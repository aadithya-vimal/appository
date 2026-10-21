"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Layers, Eye, Sparkles } from "lucide-react";

export const InteriorDesignWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EAE5DF] text-[#1F1A17] font-serif selection:bg-[#8C7A6B] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#1F1A17] text-[#EAE5DF] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#8C7A6B] transition-all shadow-md"
        >
          ← APPOSITORY // INTERIOR-STUDIO
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#D4CBC0] rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-sans text-[#8C7A6B] uppercase tracking-[0.3em] font-bold border-b border-[#EFE9E0] pb-3">
            <span>HAUTE INTERIEUR // RESIDENTIAL APARTMENT PARIS VII</span>
            <span>SPECIFICATION: MATERIAL MOODBOARD</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-normal tracking-tight text-[#1F1A17]">
            Materiality &amp; Light
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans">
            Calacatta Viola fluted marble vanities, custom quarter-sawn smoked oak millwork, unlacquered burnished brass hardware, and tailored spatial choreography.
          </p>
        </header>

        {/* Interior Material Palette Swatches */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              spec: "STONE // ITALIAN MARBLE",
              material: "Calacatta Viola Honed",
              desc: "Deep burgundy-purple brecciated veining over a warm ivory crystalline background, custom carved with reeded edges.",
            },
            {
              spec: "MILLWORK // WOODWORK",
              material: "Smoked French Oak",
              desc: "Quarter-sawn solid oak panels wire-brushed and treated with natural organic oil finishes for a low-sheen satin touch.",
            },
            {
              spec: "FURNITURE // TEXTILE",
              material: "Heavy Pierre Frey Bouclé",
              desc: "Durable unbleached wool and alpaca blend offering textural cloud-like comfort across curved bespoke banquet seating.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#D4CBC0] space-y-2 shadow-sm hover:border-[#8C7A6B] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#8C7A6B] uppercase tracking-wider block font-bold">
                {item.spec}
              </span>
              <h3 className="text-lg font-normal text-[#1F1A17]">{item.material}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4CBC0] pt-4 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>ARCHITECTURAL DIGEST AD100 STUDIO STANDARDS</span>
          <span>LIGHTING COLOR TEMPERATURE: 2700K WARM DIM</span>
        </footer>
      </div>
    </div>
  );
};
