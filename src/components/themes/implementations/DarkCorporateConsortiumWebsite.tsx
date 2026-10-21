"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, TrendingUp, Globe2, Building2 } from "lucide-react";

export const DarkCorporateConsortiumWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080B11] text-[#EDE8DF] font-serif selection:bg-[#CA8A04] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#CA8A04] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // SOVEREIGN-EQUITY
        </a>
      )}

      {/* Global institutional asset overview */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-slate-800 bg-[#0E131E] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-sans text-[#CA8A04] uppercase tracking-[0.3em] font-bold border-b border-slate-800 pb-3">
            <span>SOVEREIGN CAPITAL CONSORTIUM // ANNUAL INVESTOR CONCLAVE</span>
            <span className="text-slate-400">GLOBAL AUM: $1.42 TRILLION</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Infrastructure &amp;<br /><span className="text-[#CA8A04] not-italic font-normal">Sovereign Debt</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Deploying multi-generational private equity capital across continental high-speed rail networks, deep-water automated container ports, and clean energy grids.
          </p>
        </header>

        {/* Institutional Investment Pillars */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              pillar: "ENERGY INFRASTRUCTURE",
              allocation: "$420B Invested Capital",
              desc: "Offshore wind farm concessions in the North Sea and nuclear small modular reactor rollouts powering global data centers.",
            },
            {
              pillar: "GLOBAL REAL ESTATE",
              allocation: "$580B Prime Core Assets",
              desc: "Class-A logistics fulfillment centers, life science research campuses in Cambridge, and zero-carbon Tokyo commercial towers.",
            },
            {
              pillar: "CREDIT & SPECIAL SITUATIONS",
              allocation: "$340B Direct Lending",
              desc: "Senior secured floating-rate debt structures financing essential industrial manufacturing and medical healthcare providers.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#111724] border border-slate-800 space-y-2 hover:border-[#CA8A04] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#CA8A04] uppercase tracking-wider block font-bold">
                {item.allocation}
              </span>
              <h3 className="text-base font-normal italic text-white">{item.pillar}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-sans text-slate-500 uppercase tracking-widest font-bold">
          <span>BOARD OF GOVERNORS GLOBAL FIDUCIARY MANDATE</span>
          <span>DISCLOSURE CLASSIFICATION: CONFIDENTIAL INSTITUTIONAL USE</span>
        </footer>
      </div>
    </div>
  );
};
