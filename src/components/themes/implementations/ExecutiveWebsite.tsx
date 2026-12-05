"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Briefcase, BarChart3, Lock, ShieldAlert, ArrowUpRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ExecutiveWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#0C121E] text-[#E2E8F0] font-sans selection:bg-[#1E3A8A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="executive" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-slate-700/60 pb-8 flex flex-wrap justify-between items-start gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-red-900/40 border border-red-700/50 text-red-300 text-[10px] font-mono uppercase tracking-widest font-bold flex items-center gap-1">
                <Lock className="w-3 h-3" /> RESTRICTED · BOARD OF DIRECTORS
              </span>
              <span className="text-[10px] font-mono text-slate-400">MEMO // Q3-STRAT-CONFIDENTIAL</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
              C-Suite Executive Briefing
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
              Consolidated enterprise performance metrics, M&amp;A divestiture schedule, and sovereign risk exposure analysis.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/60 text-right min-w-36">
            <div className="text-xs font-mono text-slate-400 uppercase">EBITDA MARGIN</div>
            <div className="text-3xl font-black text-emerald-400 mt-1">38.4%</div>
            <div className="text-[10px] text-slate-400 mt-1 font-mono">▲ 320 bps YoY</div>
          </div>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              pillar: "Strategic Focus I",
              title: "APAC Supply Chain Re-Shoring",
              stat: "$420M CAPEX",
              note: "Completed transition of Tier-1 sub-assembly to Penang facility ahead of statutory compliance window.",
            },
            {
              pillar: "Strategic Focus II",
              title: "Autonomous Compute Pipeline",
              stat: "99.98% SLA",
              note: "Unified sovereign LLM private cloud instance deployment with localized EU data residency safeguards.",
            },
            {
              pillar: "Strategic Focus III",
              title: "Balance Sheet Hedging",
              stat: "2.1× NET LEVERAGE",
              note: "Fixed-rate refinancing of Senior Secured Notes with maturity profile extended across 2034 horizons.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 space-y-3 hover:border-slate-600 transition-colors"
            >
              <div className="text-[10px] font-mono text-blue-400 uppercase tracking-wider font-bold">
                {item.pillar}
              </div>
              <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
              <div className="text-xl font-mono font-bold text-slate-200">{item.stat}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-wrap justify-between items-center text-xs font-mono text-slate-400">
          <span>GOVERNANCE AUDIT: KROLL &amp; DELOITTE SIGN-OFF</span>
          <span>DOCUMENT ENCRYPTED: AES-256 GCM</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="executive" />
    </div>
  );
};
