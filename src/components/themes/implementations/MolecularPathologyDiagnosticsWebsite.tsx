'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, TestTubes, Search, Filter, AlertTriangle, CheckCircle2, Clock, FileText, QrCode } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DiagnosticAssay {
  accessionId: string;
  patientRef: string;
  testPanel: string;
  methodology: string;
  resultValue: string;
  referenceRange: string;
  status: 'In Reference' | 'Abnormal (Flagged)' | 'Critical Alert' | 'Processing';
  tatMinutes: number;
}

const DIAGNOSTIC_REPORTS: DiagnosticAssay[] = [
  { accessionId: 'ACC-89210-A', patientRef: 'PT-49102', testPanel: 'Comprehensive Metabolic Panel + Troponin-I', methodology: 'Chemiluminescent Immunoassay', resultValue: '0.08 ng/mL (Troponin-I)', referenceRange: '< 0.04 ng/mL', status: 'Abnormal (Flagged)', tatMinutes: 28 },
  { accessionId: 'ACC-89211-B', patientRef: 'PT-33109', testPanel: 'EGFR & KRAS Liquid Biopsy ctDNA Panel', methodology: 'Droplet Digital PCR (ddPCR)', resultValue: 'EGFR T790M Mutation Detected (0.4%)', referenceRange: 'Not Detected', status: 'Abnormal (Flagged)', tatMinutes: 140 },
  { accessionId: 'ACC-89212-C', patientRef: 'PT-88120', testPanel: 'Multiplex Respiratory Viral RT-PCR (22 Targets)', methodology: 'High-Plex Real-Time RT-PCR', resultValue: 'Negative across all 22 Pathogens', referenceRange: 'Negative', status: 'In Reference', tatMinutes: 45 },
  { accessionId: 'ACC-89213-D', patientRef: 'PT-11029', testPanel: 'High-Sensitivity D-Dimer & Fibrinogen', methodology: 'Immunoturbidimetric Clotting', resultValue: '4,200 ng/mL FEU', referenceRange: '< 500 ng/mL', status: 'Critical Alert', tatMinutes: 18 },
];

export const MolecularPathologyDiagnosticsWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [filter, setFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredReports = DIAGNOSTIC_REPORTS.filter((r) => {
    if (filter !== 'All' && r.status !== filter) return false;
    if (searchTerm && !r.testPanel.toLowerCase().includes(searchTerm.toLowerCase()) && !r.accessionId.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-[#070d18] text-slate-200 font-sans selection:bg-amber-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="diagnostics" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0c1626]/95 backdrop-blur border-b border-amber-900/30 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-amber-400 text-xs font-semibold border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-950/50">
                <TestTubes size={18} className="text-slate-950" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  PRISM MOLECULAR DIAGNOSTICS & DIGITAL PATHOLOGY
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50">
                    ISO 15189 / CLIA Lab
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">High-Precision Biomarker Profiling, Liquid Biopsy & Immunoassay Core</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-amber-400 bg-amber-950/60 px-3 py-1 rounded border border-amber-600/40">
              Avg Stat Turnaround: 24.6 Mins
            </span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Metric Cards */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#0f1d33] border border-amber-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Daily Accessions Logged</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">4,812</div>
            <div className="text-[10px] text-emerald-400 mt-1">99.8% Barcode Verification</div>
          </div>
          <div className="bg-[#0f1d33] border border-amber-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Critical Value Callouts</div>
            <div className="text-2xl font-bold text-red-400 font-mono mt-1">14</div>
            <div className="text-[10px] text-slate-400 mt-1">Mean Notification: 4.2 mins</div>
          </div>
          <div className="bg-[#0f1d33] border border-amber-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Automated Slide Scans</div>
            <div className="text-2xl font-bold text-amber-300 font-mono mt-1">1,250</div>
            <div className="text-[10px] text-slate-400 mt-1">40x Whole Slide Imaging</div>
          </div>
          <div className="bg-[#0f1d33] border border-amber-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Assay Specificity SLA</div>
            <div className="text-2xl font-bold text-teal-400 font-mono mt-1">99.94%</div>
            <div className="text-[10px] text-slate-400 mt-1">External EQA Confirmed</div>
          </div>
        </section>

        {/* Diagnostic Run Table */}
        <section className="bg-[#0f1d33] border border-amber-900/30 rounded-xl p-6 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">Active Diagnostic Specimen Accession Queue</h3>
              <p className="text-xs text-slate-400">Real-time PCR amplification curves and immunoassay quantitative readouts</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search specimen or test..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-[#091220] border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center bg-[#091220] p-1 rounded-lg border border-slate-800 text-xs">
                {['All', 'Abnormal (Flagged)', 'Critical Alert', 'In Reference'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      filter === tab
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {filteredReports.map((report) => (
              <div
                key={report.accessionId}
                className="bg-[#0a1424] border border-slate-800 hover:border-amber-500/40 rounded-lg p-4 space-y-2.5 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-950/70 px-2 py-0.5 rounded border border-amber-800">
                      {report.accessionId}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Patient: {report.patientRef}</span>
                    <span className="text-xs text-slate-500">• Methodology: {report.methodology}</span>
                  </div>

                  <span
                    className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${
                      report.status === 'Critical Alert'
                        ? 'bg-red-950 text-red-300 border border-red-800'
                        : report.status === 'Abnormal (Flagged)'
                        ? 'bg-amber-950 text-amber-300 border border-amber-800'
                        : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    }`}
                  >
                    {report.status}
                  </span>
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-white">{report.testPanel}</h4>
                  <div className="font-mono text-xs">
                    Result: <strong className="text-amber-300">{report.resultValue}</strong>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 font-mono">
                  <span>Reference: {report.referenceRange}</span>
                  <span>Turnaround Time: {report.tatMinutes} mins</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="diagnostics" />
    </div>
  );
};

export default MolecularPathologyDiagnosticsWebsite;
