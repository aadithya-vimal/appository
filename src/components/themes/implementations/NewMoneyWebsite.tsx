"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, TrendingUp, DollarSign, Award, ChevronRight } from "lucide-react";

export const NewMoneyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#FAFAFA] font-sans selection:bg-[#E5C158] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F3C643] to-[#ECC248] text-black text-xs font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_20px_rgba(243,198,67,0.4)]"
        >
          ← APPOSITORY // NEW-MONEY
        </a>
      )}

      {/* Carbon fiber subtle grid bg */}
      <div className="absolute inset-0 bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-white/10 p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#111] to-[#080808] shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-64 h-64 bg-[#F3C643]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.4em] text-[#F3C643] font-bold">
              HYPER-GROWTH SYNDICATE · LIQUIDITY EVENT 2026
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-xs font-mono font-bold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +448% ROIC
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter text-white leading-tight">
            Velocity <span className="bg-gradient-to-r from-[#F3C643] via-amber-200 to-[#F3C643] bg-clip-text text-transparent">&amp; Scale</span>
          </h1>

          <p className="text-sm text-neutral-400 max-w-xl mt-4 leading-relaxed font-normal">
            Forget 100-year patience. Hyper-liquid capital, algorithmic deployment, sovereign digital assets, and high-beta asymmetric alpha.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#F3C643] to-amber-500 text-black font-black text-xs uppercase tracking-wider hover:shadow-[0_0_25px_rgba(243,198,67,0.5)] transition-all">
              Allocate Capital
            </button>
            <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-all">
              Syndicate Deck
            </button>
          </div>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Algorithmic Arbitrage",
              metric: "$840M",
              sub: "Daily executed turnover across cross-venue liquidity pools.",
            },
            {
              title: "Venture Buyouts",
              metric: "18.4×",
              sub: "Target Multiple on Invested Capital (MOIC) upon primary exit.",
            },
            {
              title: "Private Aviation",
              metric: "Global 7500",
              sub: "Direct ramp access, biometric dispatch, decentralized crew ops.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#0F0F0F] border border-white/10 hover:border-[#F3C643]/40 transition-colors space-y-3"
            >
              <span className="text-xs text-neutral-400 font-mono uppercase tracking-wider block">
                {item.title}
              </span>
              <div className="text-3xl font-black text-white">{item.metric}</div>
              <p className="text-xs text-neutral-400 leading-relaxed">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
