"use client";

import { useState, useSyncExternalStore } from "react";
import { Download, FileSpreadsheet, FileText, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import {
  getReports,
  deleteReport,
  clearReports,
  exportReportAsCsv,
  exportReportAsPdf,
  exportReportAsJson,
  type SavedReport,
} from "@/lib/report-store";

const EMPTY_REPORTS: SavedReport[] = [];
const emptySubscribe = () => () => {};

export default function ReportsPage() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [deletedIds, setDeletedIds] = useState<string[]>([]);
  const [cleared, setCleared] = useState(false);
  const [search, setSearch] = useState("");

  const reports = !isClient || cleared
    ? EMPTY_REPORTS
    : getReports().filter((r) => !deletedIds.includes(r.id));

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this report?")) {
      deleteReport(id);
      setDeletedIds((prev) => [...prev, id]);
    }
  };

  const handleClear = () => {
    if (confirm("Are you sure you want to delete all reports?")) {
      clearReports();
      setCleared(true);
    }
  };

  const filteredReports = reports.filter(
    (r) =>
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.source.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="section-container py-10 flex-1">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Saved Analysis Reports</h1>
          <p className="text-muted-foreground">
            Real ELECTRA scan results saved automatically in your browser from the Web Detector—export any entry as PDF, JSON, or CSV.
          </p>
        </div>
        <Link href="/dashboard" className="btn-primary w-fit">
          <FileText className="w-4 h-4" /> New Web Analysis
        </Link>
      </div>

      <div className="glass-card p-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search reports by ID or source name..."
              className="w-full bg-slate-950/75 border border-white/15 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-cyan-400/50"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button onClick={handleClear} disabled={reports.length === 0} className="btn-secondary py-2.5 text-red-400 hover:text-red-300 hover:border-red-500/50 disabled:opacity-40">
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-950/60 border-y border-white/10 text-muted-foreground">
              <tr>
                <th className="p-4 font-medium">Report ID</th>
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Source</th>
                <th className="p-4 font-medium">Words / Segments</th>
                <th className="p-4 font-medium">AI Score</th>
                <th className="p-4 font-medium">Verdict</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filteredReports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-10 text-center text-muted-foreground">
                    No saved reports yet. Run a real scan in the <Link href="/dashboard" className="text-cyan-300 underline">Web Detector</Link> to save and export reports here.
                  </td>
                </tr>
              ) : (
                filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-mono text-xs">{report.id}</td>
                    <td className="p-4 text-muted-foreground">{report.date}</td>
                    <td className="p-4 font-medium max-w-sm truncate" title={report.source}>{report.source}</td>
                    <td className="p-4 text-xs text-muted-foreground">
                      {report.wordCount.toLocaleString()} words • {report.result?.segments ?? 1} seg
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        report.score > 75 ? "bg-red-500/10 text-red-500" :
                        report.score > 50 ? "bg-amber-500/10 text-amber-500" :
                        report.score > 30 ? "bg-yellow-500/10 text-yellow-500" :
                        "bg-emerald-500/10 text-emerald-500"
                      }`}>
                        {report.score}%
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">{report.verdict}</td>
                    <td className="p-4 flex items-center justify-end gap-2">
                      <button onClick={() => exportReportAsPdf(report)} className="p-2 hover:bg-cyan-400/20 hover:text-cyan-300 rounded transition-colors" title="Export PDF">
                        <FileText className="w-4 h-4" />
                      </button>
                      <button onClick={() => exportReportAsCsv(report)} className="p-2 hover:bg-cyan-400/20 hover:text-cyan-300 rounded transition-colors" title="Download CSV">
                        <FileSpreadsheet className="w-4 h-4" />
                      </button>
                      <button onClick={() => exportReportAsJson(report)} className="p-2 hover:bg-cyan-400/20 hover:text-cyan-300 rounded transition-colors" title="Download JSON">
                        <Download className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(report.id)} className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded transition-colors" title="Delete Report">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
