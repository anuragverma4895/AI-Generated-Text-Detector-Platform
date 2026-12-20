import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "VeriProse | ELECTRA AI Text Detector & Browser Extension",
  description:
    "Detect AI-generated vs. human text powered by a trained ELECTRA model. Use directly on the website or download the Chrome & Edge extension.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-grow flex flex-col relative z-10 pt-16">
          {children}
        </main>
        <Footer />
        <div className="bg-grid fixed inset-0 z-0 pointer-events-none opacity-40"></div>
      </body>
    </html>
  );
}
