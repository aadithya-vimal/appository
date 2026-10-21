"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Diamond, Crown, Sparkles, Shield } from "lucide-react";

interface DarkLuxuryWebsiteProps {
  isStandalone?: boolean;
}

export const DarkLuxuryWebsite: React.FC<DarkLuxuryWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08080A] text-[#F3EFE6] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black/90 text-[#D4AF37] font-sans text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all shadow-md border border-[#D4AF37]/50"
        >
          ← APPOSITORY // OBSIDIAN-SALON
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#2B2B32] pb-8 space-y-4 text-center">
          <div className="flex justify-center text-[#D4AF37] mb-2">
            <Crown className="w-8 h-8 stroke-[1.5]" />
          </div>
          <span className="text-xs font-sans tracking-[0.5em] uppercase text-[#D4AF37] block">
            PLACE VENDÔME · OBSIDIAN PRIVATE SALON
          </span>
          <h1 className="text-4xl sm:text-7xl font-light tracking-tight text-white">
            Haute Horlogerie
          </h1>
          <p className="text-xs sm:text-sm font-sans text-neutral-400 max-w-md mx-auto leading-relaxed">
            Flying triple-axis tourbillons encased in DLC obsidian titanium, sapphire crystal apertures, and hand-beveled anthracite bridges.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#101014] border border-[#2B2B32] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#D4AF37]">CALIBRE 01</span>
            <h3 className="font-serif text-xl text-white">Triple-Axis Tourbillon</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Compensating gravitational timing deviations across three orthogonal rotational planes.</p>
          </div>
          <div className="p-6 bg-[#101014] border border-[#2B2B32] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#D4AF37]">MATERIAL</span>
            <h3 className="font-serif text-xl text-white">Obsidian DLC Titanium</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Diamond-like carbon vapor deposition generating profound light-absorbing blackness.</p>
          </div>
          <div className="p-6 bg-[#101014] border border-[#2B2B32] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#D4AF37]">FINISHING</span>
            <h3 className="font-serif text-xl text-white">Anglage & Côte de Genève</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Microscopic gentian wood peg polishing on internal angles and anthracite wave stripping.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
