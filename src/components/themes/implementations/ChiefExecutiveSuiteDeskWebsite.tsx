'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, User, BarChart3, TrendingUp, Bell, Calendar, ShieldCheck, CheckSquare } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BoardDecision {
  id: string;
  topic: string;
  sponsor: string;
  status: 'Pending Signature' | 'Approved' | 'In Committee';
  targetDate: string;
  financialImpact: string;
}

const DECISIONS: BoardDecision[] = [
  { id: 'bd1', topic: 'Strategic Acquisition of Quantum Robotics Ltd.', sponsor: 'EVP Corporate Development', status: 'Pending Signature', targetDate: 'Q4 2026', financialImpact: '$340M Cash/Stock' },
  { id: 'bd2', topic: 'Global Cloud Data Sovereignty Migration Directive', sponsor: 'Chief Information Officer', status: 'Approved', targetDate: 'Q1 2027', financialImpact: '$45M OPEX Neutral' },
  { id: 'bd3', topic: 'Dividend Enhancement & Stock Repurchase Program', sponsor: 'Chief Financial Officer', status: 'In Committee', targetDate: 'Board Meeting Nov 14', financialImpact: '$1.2B Capital Authorization' },
];

export const ChiefExecutiveSuiteDeskWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [boardDecisions, setBoardDecisions] = useState<BoardDecision[]>(DECISIONS);

  const signDecision = (id: string) => {
    setBoardDecisions(prev =>
      prev.map(d => (d.id === id ? { ...d, status: 'Approved' } : d))
    );
  };

  return (
    <div className="relative min-h-screen bg-[#0E1117] text-slate-100 font-sans selection:bg-amber-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="executive-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#131720]/95 backdrop-blur-md border-b border-slate-800 px-6 py-4 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 font-semibold text-xs border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-gradient-to-tr from-amber-600 to-amber-400 text-slate-950 flex items-center justify-center font-bold text-xs">
                CEO
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  CHIEF EXECUTIVE SUITE CONSOLE
                </h1>
                <p className="text-[11px] text-slate-400">Boardroom Real-Time KPI Telemetry & Governance Desk</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 bg-slate-800 px-3 py-1 rounded border border-slate-700 text-slate-300">
              <Calendar size={13} className="text-amber-400" /> Next Board Meeting: Nov 14, 09:00 EST
            </span>
          </div>
        </div>
      </header>

      {/* Main Executive Desk View */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Executive Overview Hero */}
        <section className="bg-gradient-to-r from-[#171D29] via-[#131720] to-[#1C2230] rounded-2xl p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-950/60 text-amber-400 text-xs font-bold border border-amber-500/30">
                <ShieldCheck size={14} /> Fiduciary Executive Office
              </span>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Consolidated Enterprise Performance Matrix
              </h2>
              <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                Aggregated business unit revenue, EBITDA margins, and high-priority board resolutions requiring executive authorization.
              </p>
            </div>

            <div className={`grid gap-3 w-full sm:min-w-[260px] ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Q3 CONSOLIDATED REVENUE</span>
                <span className="text-xl font-bold font-mono text-white">$4.84B</span>
                <span className="text-[11px] text-emerald-400 block">+12.4% vs Plan</span>
              </div>
              <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block">OPERATING EBITDA</span>
                <span className="text-xl font-bold font-mono text-amber-400">32.8%</span>
                <span className="text-[11px] text-emerald-400 block">+180 bps</span>
              </div>
            </div>
          </div>
        </section>

        {/* Board Action Resolutions */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CheckSquare size={18} className="text-amber-500" /> Pending Board Action Directives ({boardDecisions.length})
            </h3>
            <span className="text-xs text-slate-500">Requires digital authorization token</span>
          </div>

          <div className="space-y-3">
            {boardDecisions.map(d => (
              <div
                key={d.id}
                className="bg-[#141822] rounded-xl p-5 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded ${
                        d.status === 'Approved'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                          : d.status === 'Pending Signature'
                          ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {d.status}
                    </span>
                    <span className="text-xs text-slate-400">Sponsor: {d.sponsor}</span>
                  </div>
                  <h4 className="text-base font-bold text-white mt-1.5">{d.topic}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Impact: <strong className="text-amber-400">{d.financialImpact}</strong> • Timeline: {d.targetDate}</p>
                </div>

                <div className="flex items-center gap-2">
                  {d.status === 'Pending Signature' ? (
                    <button
                      onClick={() => signDecision(d.id)}
                      className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-md"
                    >
                      Sign & Authorize
                    </button>
                  ) : (
                    <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                      <ShieldCheck size={14} /> Signed & Sealed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="executive-2" footerNote={"Office of the Chief Executive • Confidential Executive Governance System • Theme: Executive"} />
    </div>
  );
};
