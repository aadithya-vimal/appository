'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Dna, Activity, FileSpreadsheet, Server, BarChart3, CheckCircle, Database } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SequencingRun {
  runId: string;
  instrument: string;
  flowcellType: string;
  yieldGb: number;
  q30Score: number;
  clustersPf: string;
  status: 'Sequencing Active' | 'Basecalling Completed' | 'Variant QC Passed';
}

const NGS_RUNS: SequencingRun[] = [
  { runId: 'FLOW-NOVA-88910', instrument: 'NovaSeq X Plus (Dual 25B Flowcell)', flowcellType: '25B 2x150bp PE', yieldGb: 16200, q30Score: 94.8, clustersPf: '52.4 Billion', status: 'Sequencing Active' },
  { runId: 'FLOW-PROM-44021', instrument: 'Oxford Nanopore PromethION 48', flowcellType: 'R10.4.1 Direct RNA', yieldGb: 4850, q30Score: 99.1, clustersPf: 'Ultra-Long 180kb N50', status: 'Basecalling Completed' },
  { runId: 'FLOW-AVITI-1920', instrument: 'Element AVITI Element 2x75bp', flowcellType: 'Cloudbreak High Output', yieldGb: 1200, q30Score: 96.5, clustersPf: '2.4 Billion', status: 'Variant QC Passed' },
];

export const GenomicSequencingPipelineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedRun, setSelectedRun] = useState<SequencingRun>(NGS_RUNS[0]);

  return (
    <div className="relative min-h-screen bg-[#070913] text-slate-200 font-sans selection:bg-indigo-500 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="genomics" isStandalone={isStandalone} />
      <div id="hero">
      <header className=" bg-[#0d1020]/95 backdrop-blur border-b border-indigo-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 text-xs font-semibold border border-indigo-600/30 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-950/50">
                <Dna size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  VERITAS HIGH-THROUGHPUT GENOMICS CORE
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-700/50">
                    CLIA / CAP Accredited
                  </span>
                </h1>
                <p className="text-[11px] text-indigo-300/70">Ultrafast Next-Generation Sequencing & Epigenomic Variant Calling</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-emerald-400 flex items-center gap-1.5 bg-emerald-950/60 px-3 py-1 rounded border border-emerald-700/40">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Core Facility Online: 22.25 TB/Day
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#0f1426] border border-indigo-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Total Yield (Current Cycle)</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">22,250 Gb</div>
            <div className="text-[10px] text-emerald-400 mt-1">▲ 18.4% vs prev week</div>
          </div>
          <div className="bg-[#0f1426] border border-indigo-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Average Q30 Accuracy</div>
            <div className="text-2xl font-bold text-indigo-400 font-mono mt-1">95.4%</div>
            <div className="text-[10px] text-slate-400 mt-1">Base Error Rate &lt; 0.05%</div>
          </div>
          <div className="bg-[#0f1426] border border-indigo-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Samples in Pipeline</div>
            <div className="text-2xl font-bold text-purple-400 font-mono mt-1">3,480</div>
            <div className="text-[10px] text-slate-400 mt-1">Whole Genome & Exome</div>
          </div>
          <div className="bg-[#0f1426] border border-indigo-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">FastQ Processing Latency</div>
            <div className="text-2xl font-bold text-teal-400 font-mono mt-1">1.8 hrs</div>
            <div className="text-[10px] text-slate-400 mt-1">GPU Accelerated BWA-GATK</div>
          </div>
        </section>

        {/* Live Flowcell & Instruments Table */}
        <section className="bg-[#0f1426] border border-indigo-900/40 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-indigo-900/40 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">Active High-Throughput Sequencer Fleet</h3>
              <p className="text-xs text-slate-400">Real-time laser fluorescence and nanopore ionic current telemetry</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {NGS_RUNS.map((run) => (
              <div
                key={run.runId}
                onClick={() => setSelectedRun(run)}
                className={`p-4 rounded-lg border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  selectedRun.runId === run.runId
                    ? 'bg-[#151c36] border-indigo-500 shadow-md'
                    : 'bg-[#0c1020] border-indigo-950 hover:border-indigo-800'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-indigo-400 font-bold">{run.runId}</span>
                    <span className="text-sm font-bold text-white">{run.instrument}</span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Flowcell: <span className="text-slate-300 font-mono">{run.flowcellType}</span> • Clusters: <span className="text-slate-300 font-mono">{run.clustersPf}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs font-mono">
                  <div>
                    <span className="text-slate-400">Yield: </span>
                    <strong className="text-emerald-400">{run.yieldGb} Gb</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Q30: </span>
                    <strong className="text-indigo-300">{run.q30Score}%</strong>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-indigo-950 text-indigo-300 border border-indigo-700/50">
                    {run.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Base Coverage & Chromosome Heatmap Preview */}
        <section className="bg-[#0f1426] border border-indigo-900/40 rounded-xl p-6 space-y-4">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart3 size={16} className="text-indigo-400" /> Whole Exome Alignment Depth Across Human Chromosomes (GRCh38.p14)
          </h4>
          <div className="grid grid-cols-6 md:grid-cols-12 gap-2 text-center text-xs font-mono">
            {Array.from({ length: 24 }).map((_, i) => {
              const chr = i === 22 ? 'chrX' : i === 23 ? 'chrY' : `chr${i + 1}`;
              const depth = 90 + Math.floor(Math.sin(i) * 15 + Math.cos(i * 2) * 10);
              return (
                <div key={chr} className="bg-[#090d1a] border border-indigo-950 rounded p-2 hover:border-indigo-500 transition-colors">
                  <div className="text-[10px] text-slate-400">{chr}</div>
                  <div className="text-xs font-bold text-indigo-300 mt-1">{depth}x</div>
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                    <div className="bg-indigo-500 h-full" style={{ width: `${(depth / 120) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="genomics" />
    </div>
  );
};

export default GenomicSequencingPipelineWebsite;
