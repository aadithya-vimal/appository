'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, FlaskConical, Layers, Search, Sparkles, Activity, ShieldCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SpectralPeak {
  mzRatio: string;
  intensityPct: string;
  molecularFragment: string;
  chemicalFormula: string;
}

const PEAKS: SpectralPeak[] = [
  { mzRatio: '428.1842 m/z', intensityPct: '100.0% (Base Peak)', molecularFragment: '[M+H]+ Molecular Ion', chemicalFormula: 'C24H25N3O4' },
  { mzRatio: '384.1480 m/z', intensityPct: '42.8%', molecularFragment: '[M - CO2 + H]+ Decarboxylation', chemicalFormula: 'C23H25N3O2' },
  { mzRatio: '214.0865 m/z', intensityPct: '28.4%', molecularFragment: '[Quinolone Core Fragment]+', chemicalFormula: 'C13H12NO2' },
];

export const SpectroscopyMassSpectrometryLabWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#06080D] text-slate-200 font-mono selection:bg-cyan-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="laboratory" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0A0D15] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔬</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  ORBITRAP HIGH-RES MASS SPECTROMETRY
                </h1>
                <p className="text-[10px] text-slate-500">Thermo Fisher Orbitrap Exploris • 240,000 Mass Resolving Power</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-500/30 font-bold">
              ESI Source: Pos Ion 3.8 kV
            </span>
          </div>
        </div>
      </header>

      {/* Main Mass Spec Workspace */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <section className="bg-[#0A0E18] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers size={16} className="text-cyan-400" /> MS/MS Fragmentation Spectrum Peaks ({PEAKS.length})
            </h3>
            <span className="text-slate-500">Mass Accuracy: &lt; 0.8 ppm calibrated</span>
          </div>

          <div className="space-y-3">
            {PEAKS.map(p => (
              <div
                key={p.mzRatio}
                className="bg-[#0E1422] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-cyan-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-cyan-400">{p.mzRatio}</span>
                    <span className="text-white font-bold text-xs">{p.molecularFragment}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Chemical Formula: <strong className="text-slate-200">{p.chemicalFormula}</strong>
                  </p>
                </div>

                <div className="text-right">
                  <span className="px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-700 font-bold">
                    {p.intensityPct}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="laboratory" footerNote={"Analytical Chemistry & Spectroscopy Core Facility • Theme: Laboratory"} />
    </div>
  );
};
