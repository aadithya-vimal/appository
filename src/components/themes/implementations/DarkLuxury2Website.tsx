"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Compass, Sparkles, Shield, Anchor } from "lucide-react";

export const DarkLuxury2Website: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08090C] text-[#EDEAE3] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // SUPERYACHT-NOIR
        </a>
      )}

      {/* Nero Marquina marble veining */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#D4AF37]/30 rounded-[36px] bg-[#101218]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md relative">
          <div className="flex justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-[0.3em] font-bold border-b border-[#D4AF37]/20 pb-3">
            <span>SUPERYACHT OWNER'S SUITE // MONACO HARBOR AT MIDNIGHT</span>
            <span>CRUISING ALTITUDE: 45,000 FEET</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Nero Marquina &amp;<br /><span className="text-[#D4AF37] not-italic font-normal">Smoked Crystal</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
            Basque black marble bookmatched with electric white lightning calcite veins, black mother-of-pearl caviar spoons, hand-stitched Hermès bridle leather bulkheads, and absolute discretion.
          </p>
        </header>

        {/* Bespoke Private Commission Details */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              commission: "MARQUINA MARBLE HEARTH",
              detail: "Spanish Pyrenees Quarry",
              desc: "Zero-combustion bioethanol fireplace recessed into a monolithic slab of polished black limestone veined with natural quartz.",
            },
            {
              commission: "SMOKED CRYSTAL CELLAR",
              detail: "Bespoke Temperature 12°C",
              desc: "Three hundred bottles of Domaine de la Romanée-Conti secured in backlit matte titanium gimbals absorbing oceanic roll.",
            },
            {
              commission: "BLACK PVD CHRONOMETER",
              detail: "Marine Tourbillon Clock",
              desc: "Triple-axis gyroscopic gimbaled tourbillon crafted in DLC-coated titanium compensating for vessel motion at 28 knots.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#12151F] border border-[#D4AF37]/20 space-y-2 shadow-lg hover:border-[#D4AF37]/60 transition-colors"
            >
              <span className="text-[10px] font-sans text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.detail}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.commission}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4AF37]/20 pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-500 uppercase tracking-widest font-bold">
          <span>PRIVATE FAMILY OFFICE SANCTIONED ASSET PORTFOLIO</span>
          <span>WHISPER-QUIET ACOUSTIC INSULATION: 32 DECIBELS</span>
        </footer>
      </div>
    </div>
  );
};
