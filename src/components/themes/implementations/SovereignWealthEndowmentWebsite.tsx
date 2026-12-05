'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Landmark, ShieldCheck, PieChart, TrendingUp, Globe, FileText, CheckCircle2 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AllocationSlice {
  assetClass: string;
  percentage: number;
  aum: string;
  targetHorizon: string;
  color: string;
}

const ALLOCATIONS: AllocationSlice[] = [
  { assetClass: 'Global Inflation-Indexed Sovereign Debt', percentage: 35, aum: '$124.5B', targetHorizon: '30 Years', color: 'bg-emerald-600' },
  { assetClass: 'Private Infrastructure & Clean Grids', percentage: 25, aum: '$88.9B', targetHorizon: '50 Years', color: 'bg-blue-600' },
  { assetClass: 'Public Listed Equities (Direct ESG)', percentage: 22, aum: '$78.3B', targetHorizon: '10 Years', color: 'bg-indigo-600' },
  { assetClass: 'Real Estate & Natural Resource Reserves', percentage: 18, aum: '$64.0B', targetHorizon: '100 Years', color: 'bg-amber-600' },
];

export const SovereignWealthEndowmentWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedAssetIndex, setSelectedAssetIndex] = useState(0);

  const activeAsset = ALLOCATIONS[selectedAssetIndex];

  return (
    <div className="relative min-h-screen bg-[#0E1520] text-slate-200 font-sans selection:bg-emerald-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="institutional" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0E1520]/90 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold text-xs border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏛️</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  SOVEREIGN ENDOWMENT RESERVE
                </h1>
                <p className="text-[11px] text-slate-400">Intergenerational Capital Custody & Stewardship Authority</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono">
              Total Managed AUM: $355.7 Billion
            </span>
          </div>
        </div>
      </header>

      {/* Main Governance View */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10 font-sans">
        {/* Mandate Hero */}
        <section className="bg-gradient-to-br from-[#131D2E] via-[#0E1520] to-[#17253B] rounded-2xl p-8 md:p-12 border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-950 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                <ShieldCheck size={14} /> Constitutional Trust Mandate
              </span>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Preserving purchasing power across generations.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Operating with a perpetual 100-year investment horizon. We manage public wealth through rigorous fiduciary discipline, zero leverage speculation, and real-asset backing.
              </p>
            </div>

            <div className="bg-[#0A0E17] p-5 rounded-xl border border-slate-800 space-y-2 w-full sm:min-w-[220px]">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Annual Real Return</span>
              <p className="text-3xl font-mono font-bold text-emerald-400">+6.84%</p>
              <span className="text-xs text-slate-400">Net of sovereign inflation</span>
            </div>
          </div>
        </section>

        {/* Portfolio Asset Allocation */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <PieChart size={20} className="text-emerald-400" /> Strategic Asset Allocation
            </h3>
            <span className="text-xs text-slate-400">Audited quarterly by international supervisory board</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {ALLOCATIONS.map((alloc, idx) => (
              <div
                key={alloc.assetClass}
                onClick={() => setSelectedAssetIndex(idx)}
                className={`p-6 rounded-xl border cursor-pointer transition-all ${
                  selectedAssetIndex === idx
                    ? 'bg-[#152238] border-emerald-500 shadow-lg shadow-emerald-500/10'
                    : 'bg-[#101724] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-2xl font-mono font-bold text-white">{alloc.percentage}%</span>
                  <span className="text-xs font-bold text-emerald-400">{alloc.aum}</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-200 mb-2">{alloc.assetClass}</h4>
                <p className="text-xs text-slate-400">Horizon: {alloc.targetHorizon}</p>
              </div>
            ))}
          </div>

          {/* Asset Focus Card */}
          <div className="bg-[#121A28] rounded-xl p-6 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-emerald-400">Active Asset Class Profile</p>
              <h4 className="text-lg font-bold text-white mt-1">{activeAsset.assetClass}</h4>
              <p className="text-xs text-slate-400 mt-0.5">Committed Capital: {activeAsset.aum} • Mandate Horizon: {activeAsset.targetHorizon}</p>
            </div>
            <button className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white border border-slate-700 flex items-center gap-1.5 transition-colors">
              <FileText size={14} /> Download Policy Brief
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="institutional" footerNote={"Sovereign Wealth Endowment Reserve • Fiduciary Governance Council • Theme: Institutional"} />
    </div>
  );
};
