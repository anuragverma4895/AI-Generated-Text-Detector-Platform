"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { analyzeText, type AnalysisResult } from "@/lib/detection";
import {
  exportReportAsCsv,
  exportReportAsJson,
  exportReportAsPdf,
  saveReport,
  type SavedReport,
} from "@/lib/report-store";
import {
  getScoreLabel,
  splitTextWithSentenceScores,
  type ReportTextPart,
} from "@/lib/report-format";
import { EXTENSION_DOWNLOAD_URL } from "@/lib/constants";
import {
  AlertCircle,
  Download,
  FileText,
  History,
  Link as LinkIcon,
  Loader2,
  ScanLine,
  ShieldAlert,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

async function readApiResponse(response: Response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return {
    error: text.trim() || `Request failed with status ${response.status}`,
  };
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<"text" | "file" | "url">("text");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [sourceName, setSourceName] = useState("Pasted Text");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isFetchingUrl, setIsFetchingUrl] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [errorBanner, setErrorBanner] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [currentReport, setCurrentReport] = useState<SavedReport | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const runAnalysis = async (inputText: string, source: string) => {
    if (inputText.trim().length < 150) return;
    setErrorBanner("");
    setIsAnalyzing(true);
    setResult(null);
    setCurrentReport(null);
    try {
      const res = await analyzeText(inputText, (msg) => setProgressText(msg));
      setResult(res);
      if (!res.error) {
        const report = saveReport(res, inputText, source || "Pasted Text");
        setCurrentReport(report);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
      setProgressText("");
    }
  };

  const handleAnalyze = async () => {
    await runAnalysis(text, sourceName || "Pasted Text");
  };

  const handleUrlScan = async () => {
    if (!url.trim()) return;
    setErrorBanner("");
    setIsFetchingUrl(true);
    setProgressText("Fetching URL content...");
    try {
      const res = await fetch("/api/fetch-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await readApiResponse(res);
      if (!res.ok) throw new Error(data.error || "Failed to fetch URL");
      const trimmedUrl = url.trim();
      setText(data.text);
      setSourceName(trimmedUrl);
      setActiveTab("text");
      setIsFetchingUrl(false);
      if (data.text.trim().length >= 150) {
        await runAnalysis(data.text, trimmedUrl);
      } else {
        setProgressText("URL content extracted, but at least 150 characters are needed to analyze.");
        setTimeout(() => setProgressText(""), 4000);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setErrorBanner("Could not fetch URL: " + message);
      setIsFetchingUrl(false);
      setProgressText("");
    }
  };

  const processUploadedFile = async (file: File) => {
    setErrorBanner("");
    if (file.size > 25 * 1024 * 1024) {
      setErrorBanner("File too large. Maximum file size is 25MB.");
      return;
    }

    setIsUploading(true);
    setProgressText(`Extracting text from ${file.name}...`);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/extract-text", {
        method: "POST",
        body: formData,
      });

      const data = await readApiResponse(res);
      if (!res.ok) throw new Error(data.error || "Failed to extract text");

      setText(data.text);
      setSourceName(file.name);
      setActiveTab("text");
      setProgressText("File extracted! Review the text below and click Analyze Content.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Error reading file.";
      setErrorBanner("Could not extract file: " + message);
      setProgressText("");
    } finally {
      setIsUploading(false);
      setTimeout(() => setProgressText(""), 4000);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processUploadedFile(file);
  };

  const handleFileDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    await processUploadedFile(file);
  };

  const handleExportPdf = () => {
    if (currentReport) exportReportAsPdf(currentReport);
  };

  const handleExportJson = () => {
    if (currentReport) exportReportAsJson(currentReport);
  };

  const handleExportCsv = () => {
    if (currentReport) exportReportAsCsv(currentReport);
  };

  const getVerdictColor = (prob: number) => {
    if (prob > 75) return "text-red-500";
    if (prob > 50) return "text-amber-500";
    if (prob > 30) return "text-yellow-500";
    return "text-emerald-500";
  };

  const getReportTextClass = (part: ReportTextPart) => {
    const probability = part.probability;
    if (probability === null) return "text-muted-foreground";
    if (probability > 75) return "bg-red-500/20 text-red-200 border-b-2 border-red-500/50";
    if (probability > 50) return "bg-amber-500/20 text-amber-200 border-b-2 border-amber-500/50";
    if (probability > 30) return "bg-yellow-500/20 text-yellow-200 border-b-2 border-yellow-500/50";
    return "text-muted-foreground";
  };

  const highlightedReportText = result && !result.error
    ? splitTextWithSentenceScores(text, result.sentenceDetails)
    : [];

  const isBusy = isAnalyzing || isFetchingUrl || isUploading;
  const trimmedLen = text.trim().length;
  const wordCount = trimmedLen ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="section-container py-10 flex-1">
      <div className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">Web Detector Workspace</h1>
          <p className="text-sm text-muted-foreground">
            Run real-time AI detection using our trained ELECTRA model directly on this website.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/reports" className="btn-secondary py-2 px-4 text-xs sm:text-sm">
            <History className="w-4 h-4 text-cyan-300" /> Saved Reports
          </Link>
          <a href={EXTENSION_DOWNLOAD_URL} download className="btn-secondary py-2 px-4 text-xs sm:text-sm">
            <Download className="w-4 h-4 text-cyan-300" /> Get Browser Extension
          </a>
        </div>
      </div>

      {/* Clear 3-Step Instructions Strip */}
      <div className="glass-card p-4 mb-6 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3">
          <span className="font-bold text-cyan-300">Step 1 — Choose Input:</span> Paste text, drag-and-drop a PDF/DOCX/TXT file, or scan a public webpage URL.
        </div>
        <div className="rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3">
          <span className="font-bold text-cyan-300">Step 2 — Run ELECTRA:</span> Ensure at least 150 characters are loaded, then click <strong>Analyze Content</strong> (URL scans auto-run).
        </div>
        <div className="rounded-xl bg-white/[0.03] border border-white/5 px-4 py-3">
          <span className="font-bold text-cyan-300">Step 3 — Review &amp; Export:</span> Inspect sentence highlights, view metrics, and export PDF, JSON, or CSV reports.
        </div>
      </div>

      {errorBanner && (
        <div className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
            <span>{errorBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorBanner("")}
            className="rounded-lg p-1 hover:bg-red-500/20 text-red-300"
            aria-label="Dismiss error"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Input + Sentence Breakdown */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card overflow-hidden">
            <div className="flex border-b border-border/50">
              <button
                onClick={() => setActiveTab("text")}
                className={cn(
                  "flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors",
                  activeTab === "text"
                    ? "border-cyan-400 text-cyan-300 bg-cyan-400/5"
                    : "border-transparent text-muted-foreground hover:bg-white/5"
                )}
              >
                <FileText className="w-4 h-4" /> Paste Text
              </button>
              <button
                onClick={() => setActiveTab("file")}
                className={cn(
                  "flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors",
                  activeTab === "file"
                    ? "border-cyan-400 text-cyan-300 bg-cyan-400/5"
                    : "border-transparent text-muted-foreground hover:bg-white/5"
                )}
              >
                <Upload className="w-4 h-4" /> Upload File (PDF / DOCX / TXT)
              </button>
              <button
                onClick={() => setActiveTab("url")}
                className={cn(
                  "flex-1 py-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors",
                  activeTab === "url"
                    ? "border-cyan-400 text-cyan-300 bg-cyan-400/5"
                    : "border-transparent text-muted-foreground hover:bg-white/5"
                )}
              >
                <LinkIcon className="w-4 h-4" /> Scan Webpage URL
              </button>
            </div>

            <div className="p-6">
              {activeTab === "text" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>
                      Source: <strong className="text-slate-200">{sourceName}</strong>
                    </span>
                    {text.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setText("");
                          setSourceName("Pasted Text");
                          setResult(null);
                          setCurrentReport(null);
                          setErrorBanner("");
                        }}
                        className="hover:text-white transition-colors"
                      >
                        Clear input
                      </button>
                    )}
                  </div>
                  <textarea
                    className="w-full h-80 bg-slate-950/75 border border-white/10 rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-400/40 text-sm leading-relaxed"
                    placeholder="Paste the text you want to analyze here... (Minimum 150 characters required)"
                    value={text}
                    onChange={(e) => {
                      setText(e.target.value);
                      setSourceName("Pasted Text");
                    }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className={cn("text-xs", trimmedLen > 0 && trimmedLen < 150 ? "text-amber-400" : "text-muted-foreground")}>
                      {text.length.toLocaleString()} chars • {wordCount.toLocaleString()} words{" "}
                      {trimmedLen > 0 && trimmedLen < 150 && `(${150 - trimmedLen} more chars needed)`}
                    </span>
                    <button
                      onClick={handleAnalyze}
                      disabled={isAnalyzing || trimmedLen < 150}
                      className={cn("btn-primary", (isAnalyzing || trimmedLen < 150) && "opacity-50 cursor-not-allowed")}
                    >
                      {isAnalyzing ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>
                      ) : (
                        <><ScanLine className="w-4 h-4" /> Analyze Content</>
                      )}
                    </button>
                  </div>
                </div>
              )}
              {activeTab === "file" && (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsDraggingFile(false);
                  }}
                  onDrop={handleFileDrop}
                  className={cn(
                    "h-80 flex flex-col items-center justify-center border-2 border-dashed rounded-xl transition-colors p-6 text-center",
                    isDraggingFile ? "border-cyan-400 bg-cyan-400/10" : "border-white/15"
                  )}
                >
                  {isUploading ? (
                    <Loader2 className="w-10 h-10 text-cyan-300 animate-spin mb-4" />
                  ) : (
                    <Upload className="w-10 h-10 text-muted-foreground mb-4" />
                  )}
                  <p className="text-sm text-slate-200 font-medium mb-1">
                    {isUploading ? "Extracting text from file..." : "Drag and drop a file here, or click to select"}
                  </p>
                  <p className="text-xs text-muted-foreground mb-5">
                    Supports PDF, DOCX, and TXT files (Max 25MB). Extracted text loads into the editor for analysis.
                  </p>
                  <input
                    type="file"
                    accept=".txt,.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="btn-secondary text-xs py-2.5 px-5"
                  >
                    Select Document
                  </button>
                </div>
              )}
              {activeTab === "url" && (
                <div className="h-80 flex flex-col items-center justify-center border-2 border-dashed border-white/15 rounded-xl p-8">
                  <LinkIcon className="w-10 h-10 text-muted-foreground mb-4" />
                  <p className="text-sm text-slate-200 font-medium mb-1 text-center">
                    Scan Any Public Webpage
                  </p>
                  <p className="text-xs text-muted-foreground mb-6 text-center max-w-md">
                    Enter an HTTP/HTTPS URL. We extract the page text and automatically run ELECTRA detection.
                  </p>
                  <div className="w-full max-w-lg flex flex-col sm:flex-row gap-3">
                    <input
                      type="url"
                      placeholder="https://example.com/article"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      className="flex-1 bg-slate-950/75 border border-white/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                    />
                    <button
                      onClick={handleUrlScan}
                      disabled={isFetchingUrl || !url.trim()}
                      className="btn-primary justify-center shrink-0"
                    >
                      {isFetchingUrl ? <Loader2 className="w-4 h-4 animate-spin" /> : "Fetch & Analyze"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {progressText && (
            <div className="glass-card p-4 flex items-center justify-between">
              <span className={cn("text-sm text-cyan-300", isBusy && "animate-pulse")}>{progressText}</span>
              {isBusy && <Loader2 className="w-4 h-4 text-cyan-300 animate-spin" />}
            </div>
          )}

          {/* Result Breakdown */}
          {result && !result.error && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
                <span>Sentence-Level Analysis</span>
                <span className="text-xs font-normal text-muted-foreground px-2.5 py-1 bg-white/5 rounded border border-border/50">
                  {result.segments} segment(s) analyzed
                </span>
              </h3>

              <div className="flex flex-wrap gap-4 mb-6 text-xs border border-border/50 rounded-lg p-3 bg-slate-950/50">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-red-500/20 border border-red-500/50"></div> AI Likely (&gt;75%)</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-amber-500/20 border border-amber-500/50"></div> AI Possible (50-75%)</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-yellow-500/20 border border-yellow-500/50"></div> Uncertain (30-50%)</div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded border border-white/15"></div> Human (&lt;30%)</div>
              </div>

              <div className="bg-slate-950/75 border border-white/10 rounded-xl p-6 text-sm leading-loose break-words whitespace-pre-wrap max-h-[500px] overflow-y-auto">
                {highlightedReportText.map((part, idx) => (
                  <span
                    key={idx}
                    className={cn("rounded-sm px-0.5", getReportTextClass(part))}
                    title={getScoreLabel(part.probability)}
                  >
                    {part.text}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Results Overview & Export */}
        <div className="lg:col-span-4 space-y-6">
          <div className={cn("glass-card p-6 transition-all", result && !result.error ? "border-cyan-400/40" : "")}>
            <h3 className="font-semibold mb-6 text-center text-xs uppercase tracking-widest text-muted-foreground">
              ELECTRA Detection Result
            </h3>

            {!result ? (
              <div className="flex flex-col items-center justify-center py-12 opacity-60 text-center">
                <ScanLine className="w-16 h-16 mb-4 text-cyan-300/70" />
                <p className="text-sm font-medium mb-1">Awaiting content analysis</p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Paste text, upload a document, or enter a URL on the left to begin.
                </p>
              </div>
            ) : result.error ? (
              <div className="flex flex-col items-center justify-center py-10 text-center gap-3">
                <ShieldAlert className="w-14 h-14 text-red-500" />
                <div className="font-bold text-red-400">Analysis Failed</div>
                <p className="text-xs text-muted-foreground break-words">{result.label}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-muted/20" strokeWidth="8"></circle>
                    <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className={getVerdictColor(result.probability)} strokeWidth="8" strokeDasharray="283" strokeDashoffset={283 - (result.probability / 100) * 283}></circle>
                  </svg>
                  <div className="absolute text-center flex flex-col items-center">
                    <div className={cn("text-5xl font-black tracking-tighter", getVerdictColor(result.probability))}>
                      {result.probability.toFixed(1)}<span className="text-2xl">%</span>
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1 font-bold">AI Probability</div>
                  </div>
                </div>

                <div className="text-center w-full">
                  <div className={cn("inline-flex items-center gap-2 text-base font-bold px-4 py-2 rounded-lg bg-slate-950/70 border border-white/10", getVerdictColor(result.probability))}>
                    {result.label}
                  </div>
                </div>

                <div className="w-full mt-8 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-red-400 font-medium">AI-Generated</span>
                      <span className="font-mono text-red-400">{result.probability.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-red-600 to-red-400" style={{ width: `${result.probability}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-emerald-400 font-medium">Human-Written</span>
                      <span className="font-mono text-emerald-400">{(100 - result.probability).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400" style={{ width: `${100 - result.probability}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="w-full mt-8 space-y-2.5">
                  <button onClick={handleExportPdf} disabled={!currentReport} className="btn-primary w-full justify-center text-sm py-2.5">
                    <Download className="w-4 h-4" /> Export PDF Report
                  </button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button onClick={handleExportJson} disabled={!currentReport} className="btn-secondary justify-center text-xs py-2 px-3">
                      Download JSON
                    </button>
                    <button onClick={handleExportCsv} disabled={!currentReport} className="btn-secondary justify-center text-xs py-2 px-3">
                      Download CSV
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="glass-card p-6">
            <h3 className="font-semibold mb-4 text-xs uppercase tracking-widest text-muted-foreground">
              Writing Metrics
            </h3>
            {!result || result.error ? (
              <p className="text-xs text-muted-foreground text-center py-6">Available after analysis</p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10 text-center">
                  <div className="text-2xl font-bold mb-1">{result.segments}</div>
                  <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Segments</div>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10 text-center">
                  <div className="text-2xl font-bold mb-1">{result.sentenceDetails.length}</div>
                  <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Sentences</div>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10 text-center">
                  <div className="text-2xl font-bold mb-1">{wordCount.toLocaleString()}</div>
                  <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Words</div>
                </div>
                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10 text-center">
                  <div className="text-2xl font-bold mb-1">{text.length.toLocaleString()}</div>
                  <div className="text-[10px] uppercase text-muted-foreground tracking-wider">Chars</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
