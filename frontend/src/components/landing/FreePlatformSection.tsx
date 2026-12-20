import Link from "next/link";
import { ArrowRight, Code2, Download, ScanLine, ShieldCheck } from "lucide-react";
import { EXTENSION_DOWNLOAD_URL } from "@/lib/constants";

export function FreePlatformSection() {
  return (
    <section id="free-platform" className="section-spacing bg-bg-secondary border-t border-border/40">
      <div className="section-container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold mb-5">
            <ShieldCheck className="w-4 h-4" />
            Free &amp; Open Access
          </div>
          <h2 className="section-title">Use On This Website, In Chrome, or via API</h2>
          <p className="section-subtitle">
            Start scanning immediately on the website or download the browser extension in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Web Detector */}
          <div id="web-detector" className="depth-card flex flex-col justify-between p-7 scroll-mt-28">
            <div>
              <div className="icon-cube mb-5">
                <ScanLine className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">1. Use Directly on Website</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                No extension install required. Analyze long text, uploaded files (PDF, DOCX, TXT), or public webpage URLs right inside the Web Detector.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 mb-6">
                <li>• Paste 150+ characters or drag-and-drop a document</li>
                <li>• Enter any HTTP/HTTPS URL to fetch &amp; auto-analyze</li>
                <li>• Export highlighted PDF, JSON, or CSV reports</li>
              </ul>
            </div>
            <Link href="/dashboard" className="btn-primary w-full justify-center">
              Open Web Detector <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card 2: Browser Extension */}
          <div id="extension" className="depth-card flex flex-col justify-between p-7 scroll-mt-28 border-cyan-400/25">
            <div>
              <div className="icon-cube mb-5">
                <Download className="w-6 h-6 text-cyan-300" />
              </div>
              <h3 className="text-xl font-bold mb-2">2. Download Browser Extension</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Download the Chromium extension ZIP to scan live webpages, selected text, and local PDFs directly from Chrome, Edge, or Brave.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 mb-6">
                <li>• Click <strong>Download ZIP</strong> below &amp; unzip the folder</li>
                <li>• Open <code className="text-cyan-300">chrome://extensions/</code> &amp; enable Developer mode</li>
                <li>• Click <strong>Load unpacked</strong> &amp; select the extracted folder</li>
              </ul>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a href={EXTENSION_DOWNLOAD_URL} download className="btn-primary justify-center px-4">
                <Download className="w-4 h-4" /> Download ZIP
              </a>
              <Link href="/extension" className="btn-secondary justify-center px-4">
                Setup Guide
              </Link>
            </div>
          </div>

          {/* Card 3: API Docs */}
          <div id="api" className="depth-card flex flex-col justify-between p-7 scroll-mt-28">
            <div>
              <div className="icon-cube mb-5">
                <Code2 className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">3. Integrate via REST API</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Call our FastAPI detection endpoint directly from your own backend, CMS, or automated script using standard JSON requests.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 mb-6">
                <li>• <code className="text-emerald-300">POST /api/v1/detection/detect</code></li>
                <li>• Automatic chunking &amp; translation support</li>
                <li>• Returns overall probability + segment &amp; sentence scores</li>
              </ul>
            </div>
            <Link href="/api-docs" className="btn-secondary w-full justify-center">
              View API Docs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
