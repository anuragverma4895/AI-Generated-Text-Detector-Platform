"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  FileText,
  ScanSearch,
  Globe,
  Zap,
  Shield,
  FileCheck2,
} from "lucide-react";

const features = [
  {
    icon: <ScanSearch className="w-6 h-6 text-primary" />,
    title: "Trained ELECTRA Classifier",
    description: "Every prediction comes directly from our fine-tuned ELECTRA sequence classifier deployed on Hugging Face—zero hardcoded or random scores.",
  },
  {
    icon: <FileText className="w-6 h-6 text-secondary" />,
    title: "Segment & Sentence Breakdown",
    description: "Long texts are split cleanly at sentence boundaries into 1,500-character segments and length-weighted for accurate overall scoring.",
  },
  {
    icon: <FileCheck2 className="w-6 h-6 text-emerald-500" />,
    title: "Paste, Upload Files, or Scan URLs",
    description: "Check text directly on the website by pasting content, uploading PDF/DOCX/TXT documents, or fetching text from any public webpage URL.",
  },
  {
    icon: <Globe className="w-6 h-6 text-amber-500" />,
    title: "Auto Language Detection",
    description: "Automatically detects non-English input and translates it to English before scoring with the ELECTRA model.",
  },
  {
    icon: <Zap className="w-6 h-6 text-cyan-500" />,
    title: "Downloadable Chrome & Edge Extension",
    description: "Install the extension ZIP to scan entire webpages with the floating panel, upload PDFs in the popup, or right-click highlighted text.",
  },
  {
    icon: <Shield className="w-6 h-6 text-rose-500" />,
    title: "Exportable Analysis Reports",
    description: "Save past scans locally in your browser and export complete authenticity reports in PDF, JSON, or CSV format.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export function FeaturesSection() {
  return (
    <section id="features" className="section-spacing scroll-mt-20 bg-bg-secondary relative">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">How VeriProse Works</h2>
          <p className="section-subtitle">
            Everything built into the Chrome extension is also integrated into this web platform—use whichever workflow fits you best.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div key={idx} variants={itemVariants} className="depth-card tilt-card group p-8">
              <div className="icon-cube mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
