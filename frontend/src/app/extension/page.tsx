"use client";

import { ArrowRight, Download, Eye, FileText, Globe, MousePointerClick, ScanLine, Search, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { EXTENSION_DOWNLOAD_URL, EXTENSION_REPO_GIT_URL } from "@/lib/constants";

export default function ExtensionPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="pt-16 pb-16 relative overflow-hidden">
        <div className="glow-orb w-[600px] h-[600px] bg-primary/20 top-0 right-0 -translate-y-1/2 translate-x-1/3"></div>
        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-300/25 mb-6">
                <Globe className="w-4 h-4 text-cyan-300" />
                <span className="text-sm font-medium text-cyan-100">Chrome, Edge &amp; Brave Extension (Manifest V3)</span>
              </div>
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight mb-5">
                Download &amp; Install the <span className="gradient-text">VeriProse Extension</span>
              </h1>
              <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Prefer checking webpages without switching tabs? Download the extension ZIP below, load it into Chrome or Edge in under a minute, and scan full webpages, highlighted text, or local PDFs using our trained ELECTRA model.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href={EXTENSION_DOWNLOAD_URL} download className="btn-primary py-3.5 px-8 text-base justify-center">
                  <Download className="w-5 h-5" /> Download Extension (.ZIP)
                </a>
                <Link href="/dashboard" className="btn-secondary py-3.5 px-8 text-base justify-center">
                  <ScanLine className="w-5 h-5 text-cyan-300" /> Use Directly on Website Instead
                </Link>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Downloads <code className="text-cyan-300">VeriProse-Extension.zip</code> directly from our GitHub repository—no account or API key required.
              </p>
            </div>

            {/* Real Extension Modes Card (No fake percentages) */}
            <div className="lg:col-span-5">
              <div className="depth-card p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-cyan-300" />
                    <span className="font-bold text-sm text-white">What the Extension Can Scan</span>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-400/10 border border-emerald-400/25 px-2.5 py-0.5 rounded-full">
                    ELECTRA Powered
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="rounded-xl bg-slate-950/75 border border-white/10 p-3.5 flex items-start gap-3">
                    <Eye className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white mb-0.5">Floating Side Panel → Scan Page</div>
                      <p className="text-slate-400">Click the floating shield button on any website and press <strong>Scan Page</strong> to check all visible page content.</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-950/75 border border-white/10 p-3.5 flex items-start gap-3">
                    <MousePointerClick className="w-4 h-4 text-violet-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white mb-0.5">Highlight Text → Check AI / Right-Click</div>
                      <p className="text-slate-400">Select 150+ characters anywhere on a page and click the floating <strong>Check AI</strong> button or right-click menu.</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-950/75 border border-white/10 p-3.5 flex items-start gap-3">
                    <FileText className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-white mb-0.5">Toolbar Popup → Paste Text or Upload PDF</div>
                      <p className="text-slate-400">Click the VeriProse icon in your browser toolbar to analyze custom text, upload a PDF, and export a report.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Installation Guide */}
      <section id="install-guide" className="py-16 bg-bg-secondary border-y border-border/40 scroll-mt-20">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">How to Install &amp; Use the Extension (4 Simple Steps)</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Follow these exact steps after downloading the ZIP file to activate VeriProse in Chrome, Edge, or Brave.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4 p-6 glass-card items-start">
              <div className="w-9 h-9 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center font-bold shrink-0">1</div>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold mb-2">Download &amp; Unzip the Folder</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Click <strong>Download Extension (.ZIP)</strong> to save <code className="text-cyan-300">VeriProse-Extension.zip</code>, then right-click → <strong>Extract All</strong>. (Or clone via Git:)
                </p>
                <div className="flex flex-wrap gap-3 mb-3">
                  <a href={EXTENSION_DOWNLOAD_URL} download className="btn-primary py-2 px-4 text-xs">
                    <Download className="w-3.5 h-3.5" /> Download ZIP Now
                  </a>
                </div>
                <code className="text-xs bg-slate-950/80 p-3 rounded-lg border border-white/10 block w-full overflow-x-auto text-emerald-400">
                  git clone {EXTENSION_REPO_GIT_URL}
                </code>
              </div>
            </div>

            <div className="flex gap-4 p-6 glass-card items-start">
              <div className="w-9 h-9 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center font-bold shrink-0">2</div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Open Your Browser Extensions Page</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Copy and paste the matching address into your browser address bar:
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li>• <strong>Google Chrome:</strong> <code className="text-cyan-300 bg-cyan-400/10 px-1.5 py-0.5 rounded">chrome://extensions/</code></li>
                  <li>• <strong>Microsoft Edge:</strong> <code className="text-cyan-300 bg-cyan-400/10 px-1.5 py-0.5 rounded">edge://extensions/</code></li>
                  <li>• <strong>Brave Browser:</strong> <code className="text-cyan-300 bg-cyan-400/10 px-1.5 py-0.5 rounded">brave://extensions/</code></li>
                </ul>
              </div>
            </div>

            <div className="flex gap-4 p-6 glass-card items-start">
              <div className="w-9 h-9 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center font-bold shrink-0">3</div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Turn On Developer Mode &amp; Load Unpacked</h3>
                <p className="text-sm text-muted-foreground">
                  Toggle <strong>Developer mode</strong> ON (top-right corner of the extensions page), click <strong>Load unpacked</strong>, and select the extracted <code className="text-cyan-300">AI-generated-text-detector-main</code> folder containing <code className="text-cyan-300">manifest.json</code>.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 glass-card items-start">
              <div className="w-9 h-9 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center font-bold shrink-0">4</div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Scan Any Page, Selection, or PDF</h3>
                <p className="text-sm text-muted-foreground">
                  Pin the VeriProse shield icon to your toolbar to paste text or upload PDFs, click the floating shield button on any webpage to scan the full page, or select text and right-click <strong>&quot;Check if AI-generated&quot;</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Website Alternative */}
      <section className="py-16">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4 text-primary">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-2">Context Menu Scan</h3>
              <p className="text-sm text-muted-foreground">Highlight any text, right-click, and choose &quot;Check if AI-generated&quot; without leaving the tab.</p>
            </div>

            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center mb-4 text-secondary">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-2">Full Page Scan</h3>
              <p className="text-sm text-muted-foreground">Click the floating shield icon on any webpage to extract visible text and score it with ELECTRA.</p>
            </div>

            <div className="glass-card p-6">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-500">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-2">Draggable Side Panel &amp; Popup</h3>
              <p className="text-sm text-muted-foreground">Move the floating analysis panel anywhere on screen, or use the toolbar popup for manual text &amp; PDF checks.</p>
            </div>
          </div>

          <div className="glass-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-cyan-400/25">
            <div>
              <h3 className="text-lg font-bold mb-1">Want to analyze right now without installing anything?</h3>
              <p className="text-sm text-muted-foreground">Use the Web Detector workspace with Paste Text, PDF/DOCX/TXT Upload, and URL Scanning.</p>
            </div>
            <Link href="/dashboard" className="btn-primary shrink-0">
              Open Web Detector <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
