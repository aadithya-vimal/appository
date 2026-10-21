"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Diamond, ArrowRight, ShieldCheck } from "lucide-react";

interface DigitalLuxuryWebsiteProps {
  isStandalone?: boolean;
}

export const DigitalLuxuryWebsite: React.FC<DigitalLuxuryWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0E0F14] text-[#EDEDED] font-serif selection:bg-[#E5C378] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black text-[#E5C378] border border-[#E5C378]/40 text-xs font-sans uppercase tracking-widest hover:bg-[#E5C378] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // DIGITAL-LUXURY
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#252836] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.5em] uppercase text-[#E5C378] block">
            PRIVATE DIGITAL CONCIERGE · GENEVA & ZÜRICH
          </span>
          <h1 className="text-4xl sm:text-7xl font-light tracking-tight text-white">
            Prestige Digital Estate
          </h1>
          <p className="text-xs sm:text-sm font-sans text-neutral-400 max-w-md mx-auto leading-relaxed">
            Ultra-high-net-worth sovereign digital wealth, encrypted asset custody, and bespoke private aviation scheduling.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#161822] border border-[#252836] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#E5C378]">SUITE I</span>
            <h3 className="font-serif text-xl text-white">Sovereign Vaults</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Air-gapped multi-signature cold storage situated deep inside Swiss alpine bunkers.</p>
          </div>
          <div className="p-6 bg-[#161822] border border-[#252836] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#E5C378]">SUITE II</span>
            <h3 className="font-serif text-xl text-white">Private Aviation</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Sub-second flight charter reservation with global FBO tarmac greeting services.</p>
          </div>
          <div className="p-6 bg-[#161822] border border-[#252836] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#E5C378]">SUITE III</span>
            <h3 className="font-serif text-xl text-white">Art Advisory</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Private treaty provenance authentication for museum-tier Impressionist works.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
