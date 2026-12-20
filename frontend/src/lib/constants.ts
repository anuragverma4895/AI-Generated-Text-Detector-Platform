export const SITE_NAME = "VeriProse";
export const SITE_TAGLINE = "ELECTRA AI Text Detector";
export const SITE_DESCRIPTION =
  "Verify AI-generated vs. human writing using our trained ELECTRA model—directly in your browser on this website or via the downloadable Chrome & Edge extension.";
export const SITE_URL = "https://veriprose.app";

export const EXTENSION_DOWNLOAD_URL = "/api/extension-download";

export const EXTENSION_REPO_ZIP_URL =
  "https://github.com/anuragverma4895/AI-generated-text-detector/archive/refs/heads/main.zip";

export const EXTENSION_REPO_GIT_URL =
  "https://github.com/anuragverma4895/AI-generated-text-detector.git";

export const NAV_LINKS = [
  { label: "Web Detector", href: "/dashboard" },
  { label: "Get Extension", href: "/extension" },
  { label: "Live Check", href: "/#demo" },
  { label: "How It Works", href: "/#features" },
  { label: "Reports", href: "/reports" },
  { label: "API Docs", href: "/api-docs" },
] as const;
