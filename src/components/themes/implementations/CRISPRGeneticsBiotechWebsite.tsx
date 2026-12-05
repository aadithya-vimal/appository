'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Dna, Activity, ShieldCheck, Zap, Layers, ChevronRight, CheckCircle2, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface GuideRNA {
  geneTarget: string;
  protospacer: string;
  pam: string;
  onTargetScore: number;
  offTargetScore: number;
  cleavageEfficiency: string;
  phase: string;
}

const PIPELINE_TARGETS: GuideRNA[] = [
  { geneTarget: 'HBB (Sickle Beta-Globin)', protospacer: 'GACUCAGUAGGAACAGAGAG', pam: 'NGG (AGG)', onTargetScore: 94.2, offTargetScore: 98.7, cleavageEfficiency: '91.4% In Vitro', phase: 'Phase III Pivotal' },
  { geneTarget: 'TTR (Transthyretin Amyloidosis)', protospacer: 'CUGUCAUCACCAUGACGGAC', pam: 'NGG (CGG)', onTargetScore: 92.8, offTargetScore: 99.1, cleavageEfficiency: '88.6% In Vivo LNP', phase: 'Phase II Clinical' },
  { geneTarget: 'PCSK9 (Familial Hypercholesterolemia)', protospacer: 'AUGGUCAGCACUGUGCGGUC', pam: 'NGG (TGG)', onTargetScore: 96.5, offTargetScore: 97.4, cleavageEfficiency: '94.2% Epigenetic Silencing', phase: 'Phase I First-in-Human' },
  { geneTarget: 'DMD Exon 51 (Duchenne Distrophy)', protospacer: 'UCUAGUACCAUGCCUGUACU', pam: 'NGG (AGG)', onTargetScore: 89.4, offTargetScore: 96.2, cleavageEfficiency: '84.1% Base Editor A->G', phase: 'IND-Enabling Study' },
];

export const CRISPRGeneticsBiotechWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedTarget, setSelectedTarget] = useState<GuideRNA>(PIPELINE_TARGETS[0]);
  const [activeNucleotide, setActiveNucleotide] = useState<number | null>(null);

  return (
    <div className="relative min-h-screen bg-[#040d12] text-slate-200 font-sans selection:bg-emerald-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="biotech" isStandalone={isStandalone} />
      <div id="hero">
      <header className=" bg-[#071720]/95 backdrop-blur border-b border-emerald-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 text-emerald-400 text-xs font-semibold border border-emerald-600/30 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-950/50">
                <Dna size={18} className="text-slate-950" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  SYNTHESIS BIOTHERAPEUTICS
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/50">
                    CRISPR-Cas12f / Prime Editing
                  </span>
                </h1>
                <p className="text-[11px] text-emerald-300/70">Precision In Vivo Genome Surgery & Epigenetic Engineering</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:flex items-center gap-1.5 text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-md border border-emerald-500/30">
              <Zap size={13} /> High-Fidelity Cas Engineered
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#071c22] via-[#051419] to-[#040d12] border border-emerald-500/30 rounded-2xl p-8 relative overflow-hidden">
          <div className="max-w-3xl space-y-4 relative z-10">
            <span className="text-xs font-mono uppercase text-emerald-400 bg-emerald-950/90 px-3 py-1 rounded-full border border-emerald-600/40">
              Proprietary Nano-Lipid Cas12 Platform
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Single-Base Precision In Vivo Therapeutic Editing
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Engineered ultra-compact RNA-guided endonucleases delivered via hepatocyte- and CNS-targeted lipid nanoparticles, eliminating pathogenic single nucleotide variants without double-strand break translocations.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="bg-[#0a232b]/80 border border-emerald-800/40 p-3 rounded-lg">
                <div className="text-[11px] text-slate-400">Target Specificity</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">99.4%</div>
              </div>
              <div className="bg-[#0a232b]/80 border border-emerald-800/40 p-3 rounded-lg">
                <div className="text-[11px] text-slate-400">Off-Target Cleavage</div>
                <div className="text-lg font-bold text-teal-300 font-mono">&lt; 0.01%</div>
              </div>
              <div className="bg-[#0a232b]/80 border border-emerald-800/40 p-3 rounded-lg">
                <div className="text-[11px] text-slate-400">Delivery Vector</div>
                <div className="text-lg font-bold text-emerald-400 font-mono">LNP / AAV9</div>
              </div>
              <div className="bg-[#0a232b]/80 border border-emerald-800/40 p-3 rounded-lg">
                <div className="text-[11px] text-slate-400">Clinical Programs</div>
                <div className="text-lg font-bold text-teal-300 font-mono">6 Active</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pipeline & Interactive Sequence Explorer */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Target List */}
          <div className="lg:col-span-1 bg-[#071720] border border-emerald-900/40 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity size={16} className="text-emerald-400" /> Therapeutic Pipeline
            </h3>
            <div className="space-y-2">
              {PIPELINE_TARGETS.map((t) => (
                <div
                  key={t.geneTarget}
                  onClick={() => setSelectedTarget(t)}
                  className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                    selectedTarget.geneTarget === t.geneTarget
                      ? 'bg-emerald-950/70 border-emerald-500 text-white shadow-md shadow-emerald-950/80'
                      : 'bg-[#091e2a]/50 border-emerald-900/30 text-slate-300 hover:border-emerald-700/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-300">{t.geneTarget}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-900/60 text-emerald-200">
                      {t.phase}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 mt-1">
                    PAM: <span className="text-emerald-400">{t.pam}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Construct Inspector */}
          <div className="lg:col-span-2 bg-[#071720] border border-emerald-900/40 rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-emerald-900/40 pb-4">
              <div>
                <h4 className="text-base font-bold text-white">{selectedTarget.geneTarget}</h4>
                <p className="text-xs text-slate-400">Synthesized 20nt Spacer & Protospacer Adjacent Motif</p>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded border border-emerald-700/50">
                {selectedTarget.cleavageEfficiency}
              </span>
            </div>

            {/* Nucleotide Visualizer */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Guide RNA Sequence (5&apos; to 3&apos;)
              </label>
              <div className="flex flex-wrap gap-1.5 p-4 bg-[#030a0e] rounded-lg border border-emerald-950 font-mono text-sm">
                {selectedTarget.protospacer.split('').map((base, idx) => {
                  const colors: Record<string, string> = {
                    A: 'bg-emerald-950 text-emerald-300 border-emerald-800',
                    U: 'bg-cyan-950 text-cyan-300 border-cyan-800',
                    C: 'bg-teal-950 text-teal-300 border-teal-800',
                    G: 'bg-lime-950 text-lime-300 border-lime-800',
                  };
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveNucleotide(idx)}
                      className={`w-9 h-10 rounded border flex flex-col items-center justify-center font-bold transition-all ${
                        colors[base] || 'bg-slate-900 text-slate-200 border-slate-700'
                      } ${activeNucleotide === idx ? 'ring-2 ring-emerald-400 scale-105' : ''}`}
                    >
                      <span>{base}</span>
                      <span className="text-[9px] opacity-60 font-sans">{idx + 1}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Score Metrics */}
            <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="bg-[#05131a] p-4 rounded-lg border border-emerald-900/40 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">CFD On-Target Score</span>
                  <span className="font-bold text-emerald-400 font-mono">{selectedTarget.onTargetScore}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${selectedTarget.onTargetScore}%` }} />
                </div>
              </div>

              <div className="bg-[#05131a] p-4 rounded-lg border border-emerald-900/40 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">MIT Off-Target Safety</span>
                  <span className="font-bold text-teal-300 font-mono">{selectedTarget.offTargetScore}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-400 h-full rounded-full" style={{ width: `${selectedTarget.offTargetScore}%` }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="biotech" />
    </div>
  );
};

export default CRISPRGeneticsBiotechWebsite;
