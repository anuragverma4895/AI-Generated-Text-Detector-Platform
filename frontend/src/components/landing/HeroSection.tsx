"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Download,
  FileText,
  Globe,
  Puzzle,
  ScanLine,
  Sparkles,
} from "lucide-react";
import { EXTENSION_DOWNLOAD_URL } from "@/lib/constants";
import { Hero3DScene } from "./Hero3DScene";

export function HeroSection() {
  return (
    <section className="hero-shell relative overflow-hidden">
      <Hero3DScene />
      <div className="hero-depth-layer"></div>

      <div className="section-container relative z-10 grid min-h-[calc(100vh-5rem)] items-center gap-10 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-16">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-cyan-100 shadow-[0_14px_40px_rgba(34,211,238,0.12)] backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            <span className="text-xs font-semibold sm:text-sm">
              Powered by our trained ELECTRA model on Hugging Face
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mb-5 text-4xl font-black leading-[1.04] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Detect AI Text <span className="gradient-text">On This Website</span> or via{" "}
            <span className="text-cyan-300">Browser Extension</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0"
          >
            Choose how you want to scan: paste text, upload PDF/DOCX/TXT files, or check any
            webpage URL right here—or download our free Chrome &amp; Edge extension to analyze
            any page directly in your browser.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start"
          >
            <Link
              href="/dashboard"
              className="btn-primary depth-button w-full justify-center py-3.5 px-7 text-base sm:w-auto"
            >
              <ScanLine className="h-5 w-5" />
              Use Web Detector
            </Link>
            <a
              href={EXTENSION_DOWNLOAD_URL}
              download
              className="btn-secondary depth-button w-full justify-center py-3.5 px-7 text-base sm:w-auto"
            >
              <Download className="h-5 w-5 text-cyan-300" />
              Download Extension (.ZIP)
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400 lg:justify-start"
          >
            <a href="#demo" className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors">
              Quick test below <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <Link href="/extension#install-guide" className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors">
              Step-by-step extension install guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        </div>

        {/* Clear Dual-Workflow Quick Guide Card (No random/fake scores) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hero-console mx-auto w-full"
        >
          <div className="depth-card p-5 sm:p-7">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-cyan-300" />
                <div>
                  <h2 className="text-sm font-bold text-white sm:text-base">
                    2 Ways to Use VeriProse
                  </h2>
                  <p className="text-xs text-slate-400">
                    Both modes run the exact same trained ELECTRA model
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                Real-Time Inference
              </span>
            </div>

            <div className="grid gap-4">
              {/* Path 1: Website */}
              <div className="rounded-xl border border-white/10 bg-slate-950/75 p-4 transition-colors hover:border-cyan-400/35">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">Option 1: Use Directly on This Website</div>
                      <div className="text-xs text-slate-400">No installation needed</div>
                    </div>
                  </div>
                  <Link href="/dashboard" className="text-xs font-semibold text-cyan-300 hover:underline whitespace-nowrap">
                    Open Workspace →
                  </Link>
                </div>
                <ol className="grid gap-1.5 pl-1 text-xs text-slate-300 sm:grid-cols-3">
                  <li className="rounded-lg bg-white/[0.03] p-2.5">
                    <span className="font-bold text-cyan-300">1. Input:</span> Paste text, upload PDF/DOCX/TXT, or enter URL
                  </li>
                  <li className="rounded-lg bg-white/[0.03] p-2.5">
                    <span className="font-bold text-cyan-300">2. Analyze:</span> Needs 150+ chars; auto-chunks &amp; scores
                  </li>
                  <li className="rounded-lg bg-white/[0.03] p-2.5">
                    <span className="font-bold text-cyan-300">3. Export:</span> Sentence highlights &amp; PDF/JSON/CSV report
                  </li>
                </ol>
              </div>

              {/* Path 2: Extension */}
              <div className="rounded-xl border border-white/10 bg-slate-950/75 p-4 transition-colors hover:border-cyan-400/35">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-300">
                      <Puzzle className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">Option 2: Download Browser Extension</div>
                      <div className="text-xs text-slate-400">Chrome, Edge &amp; Brave (Manifest V3)</div>
                    </div>
                  </div>
                  <a href={EXTENSION_DOWNLOAD_URL} download className="text-xs font-semibold text-cyan-300 hover:underline whitespace-nowrap">
                    Download .ZIP →
                  </a>
                </div>
                <ol className="grid gap-1.5 pl-1 text-xs text-slate-300 sm:grid-cols-3">
                  <li className="rounded-lg bg-white/[0.03] p-2.5">
                    <span className="font-bold text-emerald-300">1. Download:</span> Get ZIP &amp; unzip folder on your PC
                  </li>
                  <li className="rounded-lg bg-white/[0.03] p-2.5">
                    <span className="font-bold text-emerald-300">2. Install:</span> Open <code className="text-cyan-200">chrome://extensions/</code> → Load unpacked
                  </li>
                  <li className="rounded-lg bg-white/[0.03] p-2.5">
                    <span className="font-bold text-emerald-300">3. Scan:</span> Scan full webpages, selected text, or PDFs
                  </li>
                </ol>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3.5 py-2.5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-cyan-300" />
                Supports English &amp; non-English auto-translation, 1500-char chunking, real logits softmax
              </span>
              <Link href="/extension" className="font-semibold text-slate-200 hover:text-cyan-300">
                Install Guide →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
