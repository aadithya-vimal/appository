"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Sparkles, Compass } from "lucide-react";

export const EarthyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F5EBE0] text-[#43281C] font-serif selection:bg-[#C2410C] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#C2410C] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#43281C] transition-all shadow-md"
        >
          ← APPOSITORY // EARTHEN-CLAY
        </a>
      )}

      {/* Raw clay pottery studio background */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#DDBEA9] rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-sans text-[#99582A] uppercase tracking-[0.25em] font-bold border-b border-[#E6CCB2] pb-3">
            <span>POTTER'S WHEEL &amp; KILN // STONEWARE &amp; TERRACOTTA</span>
            <span>FIRING TEMP: 1,220°C CONE 6</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-normal tracking-tight text-[#43281C]">
            Raw Earth &amp; Terracotta
          </h1>

          <p className="text-xs sm:text-sm text-[#7F4F24] max-w-xl leading-relaxed font-sans">
            Wedge clay, iron-rich red terracotta slip, wood ash glazes, natural pit firings, ram-earth architectural walls, and tactile organic warmth.
          </p>
        </header>

        {/* Earthen Ceramic Vessels */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              vessel: "TERRACOTTA AMPHORA",
              material: "High-Iron Red Clay",
              desc: "Porous unglazed vessel cooling water through natural surface evaporation in Mediterranean heat.",
            },
            {
              vessel: "WOOD-ASH STONEWARE",
              material: "Anagama Kiln Fired",
              desc: "Five days of pine wood embers melting directly onto stoneware clay creating natural iridescent green glazes.",
            },
            {
              vessel: "RAMMED EARTH BLOCK",
              material: "Compacted Subsoil & Lime",
              desc: "High thermal mass structural wall layers revealing subtle geological sediment striations.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#DDBEA9] space-y-2 shadow-sm hover:border-[#99582A] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#C2410C] font-bold uppercase block">
                {item.material}
              </span>
              <h3 className="text-xl font-normal text-[#43281C]">{item.vessel}</h3>
              <p className="text-xs text-[#7F4F24] leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#DDBEA9] pt-4 flex flex-wrap justify-between text-xs font-sans text-[#99582A] uppercase tracking-widest font-bold">
          <span>MINED FROM NATURAL CLAY BEDS</span>
          <span>PERFECT IMPERFECTIONS · WABI-SABI HONESTY</span>
        </footer>
      </div>
    </div>
  );
};
