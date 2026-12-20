"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { analyzeText, type AnalysisResult } from "@/lib/detection";
import { Loader2, ArrowRight, ShieldAlert, CheckCircle2, HelpCircle, ScanLine, FileUp, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function LiveDemo() {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const trimmedTextLength = text.trim().length;
  const hasText = trimmedTextLength > 0;
  const hasRecommendedLength = trimmedTextLength >= 150;

  const handleAnalyze = async () => {
    if (!hasText) return;
    setIsAnalyzing(true);
    setResult(null);
    try {
      const res = await analyzeText(text, (msg) => setProgressText(msg));
      setResult(res);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
      setProgressText("");
    }
  };

  const getVerdictIcon = (prob: number) => {
    if (prob > 75) return <ShieldAlert className="w-6 h-6 text-red-500" />;
    if (prob > 50) return <HelpCircle className="w-6 h-6 text-amber-500" />;
    if (prob > 30) return <HelpCircle className="w-6 h-6 text-yellow-500" />;
    return <CheckCircle2 className="w-6 h-6 text-emerald-500" />;
  };

  const getVerdictColor = (prob: number) => {
    if (prob > 75) return "text-red-500";
    if (prob > 50) return "text-amber-500";
    if (prob > 30) return "text-yellow-500";
    return "text-emerald-500";
  };

  return (
    <section id="demo" className="section-spacing scroll-mt-20 relative overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-cyan-300 mb-2">
              Instant Website Check
            </span>
            <h2 className="section-title mb-2">Try the Live ELECTRA Detector</h2>
            <p className="text-muted-foreground max-w-2xl">
              Paste at least 150 characters below for an instant score from the deployed Hugging Face ELECTRA model.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/dashboard" className="btn-secondary py-2.5 px-4 text-xs sm:text-sm">
              <FileUp className="w-4 h-4 text-cyan-300" />
              <LinkIcon className="w-4 h-4 text-violet-300" />
              Upload PDF/DOCX or Scan URL in Full Workspace
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="depth-card w-full p-6 md:p-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Area */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="demo-input" className="text-sm font-medium text-slate-200">
                  Step 1: Paste text to verify (minimum 150 characters)
                </label>
                {hasText && (
                  <button
                    type="button"
                    onClick={() => {
                      setText("");
                      setResult(null);
                    }}
                    className="text-xs text-muted-foreground hover:text-white transition-colors"
                  >
                    Clear text
                  </button>
                )}
              </div>
              <textarea
                id="demo-input"
                maxLength={5000}
                className="w-full h-72 resize-none rounded-xl border border-cyan-300/15 bg-slate-950/75 p-4 text-sm leading-relaxed shadow-inner shadow-black/40 transition-all focus:border-cyan-300/45 focus:outline-none focus:ring-2 focus:ring-cyan-300/20"
                placeholder="Paste an essay, article, email, or paragraph here (at least 150 characters)..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className={cn("text-xs", !hasRecommendedLength && hasText ? "text-amber-400" : "text-muted-foreground")}>
                  {text.length.toLocaleString()} / 5,000 characters{" "}
                  {hasText && !hasRecommendedLength && `(${150 - trimmedTextLength} more needed)`}
                </span>
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !hasRecommendedLength}
                  className={cn(
                    "btn-primary depth-button py-2.5 px-6 transition-all",
                    (!hasRecommendedLength || isAnalyzing) ? "opacity-50 cursor-not-allowed saturate-0" : "shadow-[0_0_28px_rgba(34,211,238,0.22)]"
                  )}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Step 2: Analyze Text
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
              {progressText && (
                <div className="text-xs text-cyan-300 animate-pulse text-right">{progressText}</div>
              )}
            </div>

            {/* Results Area */}
            <div className="lg:col-span-4 flex flex-col border-t lg:border-t-0 lg:border-l border-border/50 pt-8 lg:pt-0 lg:pl-8">
              <h3 className="text-sm font-semibold text-slate-200 mb-6">Step 3: ELECTRA Result</h3>
              
              {!result && !isAnalyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-60 py-8">
                  <ScanLine className="w-12 h-12 mb-4 text-cyan-300/70" />
                  <p className="text-sm font-medium text-slate-300 mb-1">Awaiting text input</p>
                  <p className="text-xs text-muted-foreground max-w-xs">
                    Results come directly from our deployed ELECTRA classifier on Hugging Face.
                  </p>
                </div>
              )}

              {isAnalyzing && (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                  <div className="w-16 h-16 relative flex items-center justify-center mb-4">
                    <svg viewBox="0 0 100 100" className="w-full h-full animate-spin">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-primary/20" strokeWidth="8"></circle>
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-cyan-400" strokeWidth="8" strokeDasharray="283" strokeDashoffset="70"></circle>
                    </svg>
                  </div>
                  <p className="text-sm text-cyan-300 animate-pulse">Running ELECTRA Model...</p>
                </div>
              )}

              {result && result.error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-8"
                >
                  <ShieldAlert className="w-12 h-12 text-red-500" />
                  <span className="font-bold text-red-400">Analysis Failed</span>
                  <p className="text-xs text-muted-foreground break-words">
                    {result.label}
                  </p>
                </motion.div>
              )}

              {result && !result.error && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center"
                >
                  <div className="relative w-36 h-36 flex items-center justify-center mb-5">
                    <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-muted/20" strokeWidth="8"></circle>
                      <circle 
                        cx="50" cy="50" r="45" fill="none" stroke="currentColor" 
                        className={getVerdictColor(result.probability)} 
                        strokeWidth="8" strokeDasharray="283" 
                        strokeDashoffset={283 - (result.probability / 100) * 283}
                        style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                      ></circle>
                    </svg>
                    <div className="absolute text-center">
                      <div className={cn("text-3xl font-black", getVerdictColor(result.probability))}>
                        {result.probability.toFixed(1)}%
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">AI Score</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    {getVerdictIcon(result.probability)}
                    <span className={cn("font-bold text-lg", getVerdictColor(result.probability))}>
                      {result.label}
                    </span>
                  </div>

                  <div className="w-full space-y-2 mb-4">
                    <div className="flex justify-between text-xs">
                      <span className="text-red-400">AI-Generated</span>
                      <span className="font-mono text-red-400">{result.probability.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: `${result.probability}%` }}></div>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-emerald-400">Human-Written</span>
                      <span className="font-mono text-emerald-400">{(100 - result.probability).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                      <div className="h-full bg-emerald-500" style={{ width: `${100 - result.probability}%` }}></div>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground text-center mb-4">
                    {result.segments} segment(s) • {result.sentenceDetails.length} sentence(s) analyzed
                  </p>

                  <Link href="/dashboard" className="btn-secondary w-full justify-center py-2 text-xs">
                    Open Full Workspace for Sentence Highlights &amp; PDF Export
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
