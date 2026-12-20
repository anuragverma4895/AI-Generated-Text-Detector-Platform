import asyncio
import re
import math
import httpx
from app.config import settings

def clean_text(text: str) -> str:
    """Preprocess text by removing artifacts (ported from extension)."""
    text = re.sub(r'<<.*?>>', '', text)
    text = re.sub(r'\s+([?.!,;:])', r'\1', text)
    text = re.sub(r'#{1,6}\s*', ' ', text)
    text = re.sub(r'```', '', text)
    text = text.replace('`', '').replace('**', '').replace('__', '')
    text = text.replace('\\[', '').replace('\\]', '').replace('\\(', '').replace('\\)', '')
    text = text.replace('\r\n', '\n').replace('\r', '\n')
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    text = text.strip()
    text = re.sub(r'URL_\d+', '', text)
    return text

def is_likely_english(text: str) -> bool:
    """Detect if text is primarily English."""
    latin_chars = len(re.findall(r'[a-zA-Z]', text))
    all_alpha = len(re.findall(r'[^\W\d_]', text))
    if all_alpha == 0:
        return True
    return (latin_chars / all_alpha) > 0.7

def segment_text(text: str, max_chars: int = 1500) -> list[str]:
    """Segment text into chunks for the model."""
    if len(text) <= max_chars:
        return [text]

    segments = []
    # Split by sentence boundaries roughly
    sentences = re.split(r'(?<=[.!?])\s+', text)
    current = ""

    for sentence in sentences:
        if len(current + " " + sentence) > max_chars and len(current) > 0:
            segments.append(current.strip())
            current = sentence
        else:
            current += (" " if current else "") + sentence

    if current.strip():
        segments.append(current.strip())

    # Fallback: split any remaining oversized segment by words
    final_segments = []
    for seg in segments:
        if len(seg) <= max_chars:
            final_segments.append(seg)
        else:
            words = seg.split()
            chunk = ""
            for word in words:
                if len(chunk + " " + word) > max_chars and chunk:
                    final_segments.append(chunk.strip())
                    chunk = word
                else:
                    chunk += (" " if chunk else "") + word
            if chunk.strip():
                final_segments.append(chunk.strip())

    return final_segments

def softmax(logits: list[float]) -> float:
    """Convert logits to AI probability."""
    max_logit = max(logits)
    scaled_logits = [math.exp(l - max_logit) for l in logits]
    total = sum(scaled_logits)
    probs = [l / total for l in scaled_logits]
    return probs[1]

async def translate_text(text: str) -> str:
    """Translate non-English text to English."""
    params = {
        "client": "gtx",
        "sl": "auto",
        "tl": "en",
        "dt": "t",
        "q": text,
    }
    async with httpx.AsyncClient() as client:
        response = await client.get(
            settings.TRANSLATE_API_URL,
            params=params,
            timeout=30.0,
        )
        response.raise_for_status()
        data = response.json()
        if not data or not isinstance(data[0], list):
            raise ValueError("Translation service returned an unexpected response.")
        translated = "".join(item[0] for item in data[0] if item and item[0])
        return translated

async def predict_segment(client: httpx.AsyncClient, text: str) -> list[float]:
    """Call HF API to predict AI likelihood for a segment."""
    headers = {"Content-Type": "application/json"}
    token = settings.HF_TOKEN.strip()
    if token:
        headers["Authorization"] = f"Bearer {token}"

    response = await client.post(
        settings.HF_API_URL,
        headers=headers,
        json={"inputs": text},
        timeout=90.0
    )
    response.raise_for_status()
    data = response.json()

    # Format can be [[logit0, logit1]] or [logit0, logit1]
    logits = data[0] if isinstance(data, list) and data and isinstance(data[0], list) else data
    if not isinstance(logits, list) or len(logits) < 2:
        raise ValueError("The model service returned an unexpected response.")

    numeric_logits = [float(x) for x in logits]
    if not all(math.isfinite(x) for x in numeric_logits):
        raise ValueError("The model service returned invalid prediction scores.")

    return numeric_logits

async def analyze_full_text(raw_text: str) -> dict:
    """Full analysis pipeline."""
    text = clean_text(raw_text)

    if not text or len(text) < 150:
        return {"probability": 0, "label": "Text too short (Need 150+ chars)", "segments": 0, "error": True}

    if not is_likely_english(text):
        try:
            translated = await translate_text(text)
            text = clean_text(translated)
        except httpx.HTTPStatusError as e:
            return {
                "probability": 0,
                "label": f"Translation service error (HTTP {e.response.status_code}). Please try again or provide English text.",
                "segments": 0,
                "error": True,
            }
        except Exception as e:
            return {
                "probability": 0,
                "label": f"Translation failed: {str(e)}",
                "segments": 0,
                "error": True,
            }

        if len(text) < 150:
            return {
                "probability": 0,
                "label": "Not enough text remained after translation. Please provide a longer sample.",
                "segments": 0,
                "error": True,
            }

    segments = [seg for seg in segment_text(text, 1500) if len(seg.strip()) >= 10]

    if not segments:
        return {"probability": 0, "label": "No readable text was found to analyze.", "segments": 0, "error": True}

    semaphore = asyncio.Semaphore(min(3, len(segments)))

    async def analyze_one(client: httpx.AsyncClient, segment: str) -> dict:
        async with semaphore:
            try:
                logits = await predict_segment(client, segment)
                prob = softmax(logits)
                if not math.isfinite(prob):
                    raise ValueError("The model returned an invalid probability.")
                return {"text": segment, "prob": prob, "length": len(segment), "error": None}
            except Exception as e:
                return {"text": segment, "prob": None, "length": len(segment), "error": str(e)}

    async with httpx.AsyncClient() as client:
        outcomes = await asyncio.gather(*(analyze_one(client, seg) for seg in segments))

    successful = [item for item in outcomes if item["error"] is None]
    failed = [item for item in outcomes if item["error"] is not None]

    if not successful:
        first_error = failed[0]["error"] if failed else "Unknown model error"
        return {
            "probability": 0,
            "label": f"Model service error: {first_error}",
            "segments": 0,
            "error": True,
        }

    total_len = sum(r["length"] for r in successful)
    weighted_prob = sum(r["prob"] * r["length"] for r in successful) / total_len
    probability = weighted_prob * 100

    if probability > 75:
        label = "Likely AI-Generated"
    elif probability > 50:
        label = "Possibly AI-Generated"
    elif probability > 30:
        label = "Mixed / Uncertain"
    else:
        label = "Likely Human-Written"

    segment_details = [
        {"text": item["text"], "probability": item["prob"] * 100}
        for item in successful
    ]

    sentence_details = []
    for seg in segment_details:
        sentences = re.split(r'(?<=[.!?])\s+', seg["text"])
        for sentence in sentences:
            if sentence.strip():
                sentence_details.append({
                    "text": sentence.strip(),
                    "probability": seg["probability"]
                })

    return {
        "probability": probability,
        "label": label,
        "segments": len(successful),
        "segmentDetails": segment_details,
        "sentenceDetails": sentence_details,
        "partial": len(failed) > 0,
        "failedSegments": len(failed),
    }
