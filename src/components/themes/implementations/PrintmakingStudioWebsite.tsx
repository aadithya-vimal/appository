"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Sparkles, Compass, Hammer } from "lucide-react";

export const PrintmakingStudioWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E8] text-[#241F1A] font-serif selection:bg-[#B45309] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#18181C] text-[#FAF5E8] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#B45309] transition-all shadow-md"
        >
          ← APPOSITORY // INTAGLIO-PRESS
        </a>
      )}

      {/* Plate mark deboss indentation */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#18181C] bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#B45309]">
          <div className="flex justify-between items-center text-xs font-mono text-[#B45309] uppercase tracking-[0.3em] font-bold border-b border-[#18181C] pb-3">
            <span>FINE ART PRINTMAKING ATELIER // TAKACH INTAGLIO ETCHING PRESS</span>
            <span className="text-[#18181C]">EDITION: 12 / 50 SIGNED &amp; NUMBERED</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-[#18181C] leading-none">
            Copper Plate &amp;<br /><span className="text-[#B45309]">Plate Mark</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Hand-wiping heavy oil-based Charbonnel etching ink from polished copper plates using starched tarlatan cloth, rolling through four tons of steel cylinder pressure to press ink deep into damp cotton paper fibers.
          </p>
        </header>

        {/* Traditional Printmaking Processes */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              technique: "HARD GROUND ETCHING",
              chemistry: "Nitric Acid Bath on Copper",
              desc: "Drawing through an asphaltum wax ground with an etching needle, exposing bare metal lines bitten by acid into deep ink reservoirs.",
            },
            {
              technique: "ROSIN DUST AQUATINT",
              chemistry: "Fused Micro-Dot Resin Crystals",
              desc: "Creating rich velvety photographic tones of shadow by melting powdered pine rosin onto plates before staged acid baths.",
            },
            {
              technique: "DAMPENED BFK RIVES PAPER",
              chemistry: "Heavy 280 GSM 100% Cotton Rag",
              desc: "Soaked in water baths to soften sizing, allowing paper fibers to mold completely into plate grooves under extreme cylinder pressure.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-[#18181C] space-y-2 shadow-sm hover:border-[#B45309] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#B45309] uppercase tracking-wider block font-bold">
                {item.chemistry}
              </span>
              <h3 className="text-base font-bold uppercase text-[#18181C]">{item.technique}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#18181C] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>MASTER PRINTER ATELIER CHOP EMBOSSED AT LOWER MARGIN</span>
          <span>LIMITED EDITION PRINTS // NO RE-STRIKES AUTHORIZED</span>
        </footer>
      </div>
    </div>
  );
};
