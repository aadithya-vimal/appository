'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, FlaskConical, Dna, ShieldCheck, CheckCircle2, Layers, Activity } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BioreactorBatch {
  batchId: string;
  biologicProduct: string;
  titerYield: string;
  purityHplc: string;
  incubationHours: string;
  gmpStatus: 'Passed Release' | 'In Purification' | 'Sterile Fill';
}

const BATCHES: BioreactorBatch[] = [
  { batchId: 'MAB-BATCH-882', biologicProduct: 'Anti-IL23 Recombinant mAb', titerYield: '8.4 g/L', purityHplc: '99.4% Monomer', incubationHours: '336 hrs', gmpStatus: 'Passed Release' },
  { batchId: 'MAB-BATCH-883', biologicProduct: 'Bispecific T-Cell Engager (BiTE)', titerYield: '5.2 g/L', purityHplc: '98.8% Monomer', incubationHours: '280 hrs', gmpStatus: 'In Purification' },
  { batchId: 'AAV-BATCH-104', biologicProduct: 'AAV9 Gene Therapy Vector Capsid', titerYield: '4.2e14 vg/L', purityHplc: '96.5% Full Capsid', incubationHours: '168 hrs', gmpStatus: 'Sterile Fill' },
];

export const BiopharmaceuticalFormulationLabWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#070A0F] text-slate-200 font-mono selection:bg-teal-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="pharmaceutical" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0C1018] border-b border-teal-900/40 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-400 font-bold border border-teal-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🧪</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  GENOPHARM BIOREACTOR & FORMULATION LAB
                </h1>
                <p className="text-[10px] text-slate-500">cGMP Monoclonal Antibody Bioprocessing & Lyophilization Suite</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-teal-400 bg-teal-950/60 px-2.5 py-1 rounded border border-teal-500/30 font-bold flex items-center gap-1">
              <ShieldCheck size={13} /> cGMP Annex 1 Cleanroom Grade A
            </span>
          </div>
        </div>
      </header>

      {/* Main Bioreactor View */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="bg-[#0C111B] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FlaskConical size={16} className="text-teal-400" /> Active Bioprocess Production Batches ({BATCHES.length})
            </h3>
            <span className="text-slate-500">Continuous 2,000L Single-Use Bioreactor Telemetry</span>
          </div>

          <div className="space-y-3">
            {BATCHES.map(b => (
              <div
                key={b.batchId}
                className="bg-[#101624] p-5 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-teal-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-white font-bold text-sm">{b.batchId}</span>
                    <span className="text-teal-400">[{b.biologicProduct}]</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-1">
                    Titer: <strong className="text-emerald-400">{b.titerYield}</strong> • Purity HPLC: <strong className="text-white">{b.purityHplc}</strong> • Cycle: {b.incubationHours}
                  </p>
                </div>

                <div className="text-right">
                  <span className="px-2.5 py-1 rounded bg-teal-950 text-teal-300 border border-teal-500/30 font-bold">
                    {b.gmpStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="pharmaceutical" footerNote={"GenoPharm Biopharmaceutical Manufacturing • FDA 21 CFR Part 11 Compliant • Theme: Pharmaceutical"} />
    </div>
  );
};
