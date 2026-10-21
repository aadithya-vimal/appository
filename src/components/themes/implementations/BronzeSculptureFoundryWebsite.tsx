"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Hammer, Compass, Sparkles } from "lucide-react";

export const BronzeSculptureFoundryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#140F0A] text-[#EDE4DA] font-serif selection:bg-[#D97706] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#D97706] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // RODIN-BRONZE-FOUNDRY
        </a>
      )}

      {/* Heavy statuary bronze patina with verdigris highlights */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#59391D] bg-[#1E150F] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#D97706] uppercase tracking-[0.3em] font-bold border-b border-[#3D2614] pb-3">
            <span>FONDERIE RUDIER PARIS // AUGUSTE RODIN CIRE PERDUE ATELIER</span>
            <span className="text-[#0D9488]">POURING TEMP: 1,180°C MOLTEN ALLOY</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Lost Wax &amp;<br /><span className="text-[#D97706] not-italic font-normal">Verdigris Patina</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Molten copper and tin poured into ceramic shell molds where beeswax once lived, chasing parting lines with riffler rasps, and applying hot blowtorch nitrate washes to blossom ancient emerald verdigris.
          </p>
        </header>

        {/* Foundry Casting Steps */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              phase: "01 // CIRE PERDUE (LOST WAX)",
              tech: "Microcrystalline Wax Sprues",
              desc: "Sculptor's delicate clay thumbprints replicated in wax, gated with vents and gates, and coated in ceramic colloidal silica slurry.",
            },
            {
              phase: "02 // CRUCIBLE BRONZE POUR",
              tech: "88% Copper · 12% Tin Alloy",
              desc: "Tipping glowing graphite crucibles to fill incandescent molds under blinding showers of white borax flux sparks.",
            },
            {
              phase: "03 // CHEMICAL TORCH PATINA",
              tech: "Ferric & Cupric Nitrates",
              desc: "Brushing chemical salts onto bronze heated with an oxy-acetylene torch to bloom deep chocolate brown and chalky seafoam turquoise.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#18110B] border border-[#59391D] space-y-2 hover:border-[#D97706] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#0D9488] uppercase tracking-wider block font-bold">
                {item.tech}
              </span>
              <h3 className="text-base font-normal italic text-white">{item.phase}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3D2614] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>MUSEUM RODIN OFFICIAL FOUNDRY CASTING CHOP AFFIXED</span>
          <span>BRONZE SURVIVES CIVILIZATIONS AND MONUMENTS</span>
        </footer>
      </div>
    </div>
  );
};
