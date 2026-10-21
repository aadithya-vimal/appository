"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Sparkles, Compass, Lock } from "lucide-react";

export const GoldBullionVaultWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#120F0A] text-[#F3EEDC] font-serif selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F59E0B] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(245,158,11,0.6)]"
        >
          ← APPOSITORY // FORT-KNOX-BULLION
        </a>
      )}

      {/* Radiant golden bullion luster */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#F59E0B] bg-[#1C170E] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#F59E0B] uppercase tracking-[0.3em] font-bold border-b border-[#3D3017] pb-3">
            <span>FEDERAL RESERVE SUBTERRANEAN BEDROCK VAULT // 80 FEET BELOW MANHATTAN</span>
            <span className="text-amber-300">PURITY: 999.9 FINE GOLD</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Good Delivery &amp;<br /><span className="text-[#F59E0B]">400-Oz Ingots</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Seven thousand metric tons of solid gold stacked in wire-caged subterranean compartments, London Bullion Market Association assay hallmarks, and the timeless store of value that outlives empires.
          </p>
        </header>

        {/* Bullion Asset Benchmarks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "400 OZ", label: "Bar Weight", sub: "12.4 Kilograms (27.4 Lbs)" },
            { metric: "99.99%", label: "Elemental Purity", sub: "LBMA Good Delivery Standard" },
            { metric: "19.32 G/CM³", label: "Immense Density", sub: "Twice as Heavy as Lead" },
            { metric: "CORROSION-FREE", label: "Chemical Nobility", sub: "Unaffected by Time or Acid" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#18130B] border-2 border-[#F59E0B]/60 space-y-1">
              <span className="text-[10px] font-mono text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Vault Architectural Safeguards */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "90-TON REVOLVING STEEL CYLINDER",
              desc: "A massive rotating air-tight steel door lowered into Manhattan bedrock, opened only by three synchronized combination dials.",
            },
            {
              system: "MAGNESIUM SCALES ASSAY",
              desc: "Precision mechanical balance beams verifying bar weights to within one one-thousandth of a troy ounce.",
            },
            {
              system: "SOVEREIGN CUSTODY COMPARTMENTS",
              desc: "122 separate wire-mesh cages holding gold bullion earmarked for foreign central banks and the International Monetary Fund.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-[#18130B] border border-[#F59E0B]/40 space-y-2 hover:border-[#F59E0B] transition-colors"
            >
              <h3 className="text-sm font-bold uppercase text-white">{card.system}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3D3017] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>LONDON BULLION MARKET ASSOCIATION (LBMA) GOOD DELIVERY SPEC</span>
          <span>GOLD IS MONEY; EVERYTHING ELSE IS CREDIT // J.P. MORGAN 1912</span>
        </footer>
      </div>
    </div>
  );
};
