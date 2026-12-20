import Link from "next/link";
import { EXTENSION_DOWNLOAD_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/constants";
import { ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 bg-slate-950/90 backdrop-blur-sm">
      <div className="section-container">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-200/35 to-transparent"></div>

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_0.75fr_0.75fr] lg:gap-12 lg:py-14">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 shadow-lg shadow-black/20">
                <ShieldCheck className="h-5 w-5 text-cyan-300" />
              </span>
              <span className="text-xl font-bold">{SITE_NAME}</span>
            </Link>
            <p className="max-w-md text-sm leading-7 text-muted-foreground">
              {SITE_DESCRIPTION}
            </p>
            <a
              href="https://github.com/anuragverma4895/AI-Generated-Text-Detector-Platform"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex text-sm font-medium text-muted-foreground transition-colors hover:text-cyan-300"
            >
              Platform GitHub Repository →
            </a>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-300">Website Tools</h3>
            <ul className="space-y-3">
              <li><Link href="/dashboard" className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">Web Detector</Link></li>
              <li><Link href="/#demo" className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">Live Check</Link></li>
              <li><Link href="/reports" className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">Saved Reports</Link></li>
              <li><Link href="/api-docs" className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">API Docs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-300">Extension</h3>
            <ul className="space-y-3">
              <li><a href={EXTENSION_DOWNLOAD_URL} download className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">Download Extension (.ZIP)</a></li>
              <li><Link href="/extension" className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">Extension Overview</Link></li>
              <li><Link href="/extension#install-guide" className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">How to Install</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-300">Source &amp; Model</h3>
            <ul className="space-y-3">
              <li><Link href="/#features" className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors">How It Works</Link></li>
              <li>
                <a
                  href="https://github.com/anuragverma4895/AI-generated-text-detector"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  Extension GitHub Repo
                </a>
              </li>
              <li>
                <a
                  href="https://huggingface.co/spaces/DipaGhosh56/Electra_AI_vs_Human"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-cyan-300 transition-colors"
                >
                  ELECTRA Model Space
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-center text-sm text-muted-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE_NAME}. Open Web &amp; Extension Platform.</p>
          <p>Powered by Trained ELECTRA Model on Hugging Face</p>
        </div>
      </div>
    </footer>
  );
}
