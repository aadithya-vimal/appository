'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Rocket, TrendingUp, DollarSign, Filter, ChevronRight, CheckCircle2, Award } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DealOpportunity {
  id: string;
  startupName: string;
  round: 'Seed' | 'Series A' | 'Series B';
  sector: string;
  checkSize: string;
  leadPartner: string;
  stage: 'Pitch Review' | 'Technical DD' | 'Term Sheet Issued' | 'Closed';
}

const DEALS: DealOpportunity[] = [
  { id: 'd1', startupName: 'QuantumCell Solid-State Energy', round: 'Series A', sector: 'DeepTech / Clean Energy', checkSize: '$12.0M Lead', leadPartner: 'Sarah Chen', stage: 'Term Sheet Issued' },
  { id: 'd2', startupName: 'Synthetica Spatial Bio-Foundry', round: 'Seed', sector: 'Synthetic Biology', checkSize: '$4.5M Lead', leadPartner: 'Marcus Thorne', stage: 'Technical DD' },
  { id: 'd3', startupName: 'MeshGuard Autonomous Defense AI', round: 'Series B', sector: 'Cybersecurity', checkSize: '$25.0M Co-Lead', leadPartner: 'Elena Rostova', stage: 'Closed' },
];

export const VentureCapitalDealFlowPipelineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#0A0D14] text-slate-100 font-sans selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="investment" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0E131F] border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold text-xs border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🚀</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white font-mono">
                  HORIZON VENTURE PARTNERS
                </h1>
                <p className="text-[11px] text-slate-400">Early-Stage Frontier Technology & DeepTech Deal Pipeline</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded border border-emerald-500/30 font-bold">
              Fund IV: $650M Active Capital
            </span>
          </div>
        </div>
      </header>

      {/* Main VC Dealflow Studio */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Fund Metrics Banner */}
        <section className="bg-[#121826] rounded-2xl p-8 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-500/30 font-mono">
                INVESTMENT COMMITTEE ACTIVE QUEUE
              </span>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                High-Conviction Frontier Tech Allocations
              </h2>
              <p className="text-slate-400 text-xs">
                Backing visionary founders building category-defining platforms in quantum systems, biology, and autonomous infrastructure.
              </p>
            </div>

            <div className={`grid gap-3 w-full sm:min-w-[240px] font-mono ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="bg-[#161F30] p-4 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">ACTIVE PIPELINE</span>
                <span className="text-xl font-bold text-white">48 Deals</span>
              </div>
              <div className="bg-[#161F30] p-4 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">COMMITTED YTD</span>
                <span className="text-xl font-bold text-emerald-400">$142.5M</span>
              </div>
            </div>
          </div>
        </section>

        {/* Live Deals Pipeline */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-400" /> Active Stage Opportunities ({DEALS.length})
            </h3>
            <span className="text-slate-500 text-xs">Updated in real-time by investment team</span>
          </div>

          <div className="space-y-3">
            {DEALS.map(deal => (
              <div
                key={deal.id}
                className="bg-[#121826] p-5 rounded-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded text-[10px] border border-emerald-500/30">
                      {deal.round}
                    </span>
                    <span className="text-slate-400 text-[11px]">{deal.sector}</span>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1">{deal.startupName}</h4>
                  <p className="text-slate-400 text-[11px] mt-0.5 font-mono">
                    Check: <strong className="text-emerald-400">{deal.checkSize}</strong> • Sponsor: {deal.leadPartner}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 rounded bg-[#161F30] text-slate-300 border border-slate-700 font-mono text-xs">
                    Stage: {deal.stage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="investment" footerNote={"Horizon Venture Partners LLC • Silicon Valley • London • Theme: Investment"} />
    </div>
  );
};
