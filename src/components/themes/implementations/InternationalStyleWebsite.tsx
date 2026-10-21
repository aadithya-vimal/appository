"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Compass, Layers, Building } from "lucide-react";

export const InternationalStyleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1A1816] text-[#E8E2D8] font-sans selection:bg-[#B8860B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#B8860B] text-black text-[10px] font-mono uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // SEAGRAM-TOWER
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#4A423B] bg-[#24201D] p-8 sm:p-14 space-y-4 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-mono text-[#D4AF37] uppercase tracking-[0.3em] font-bold border-b border-[#38322D] pb-3">
            <span>MIES VAN DER ROHE // SEAGRAM TOWER NEW YORK</span>
            <span>375 PARK AVENUE · 1958</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light uppercase tracking-tight text-white leading-none">
            Bronze &amp;<br /><span className="text-[#D4AF37]">Smoked Glass</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-light">
            Extruded architectural bronze I-beam mullions, non-structural glass curtain wall skin, monumental set-back granite plaza with twin fountains, and "Less is more" tectonic purity.
          </p>
        </header>

        {/* International Style Structural Details */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              detail: "CURTAIN WALL FACADE",
              title: "Toned Topaz Glass",
              desc: "Continuous skin of floor-to-ceiling tinted heat-absorbing glass suspended outside the steel structural skeleton.",
            },
            {
              detail: "ARCHITECTURAL I-BEAMS",
              title: "Decorative Structural Expression",
              desc: "Extruded 4.5-inch bronze mullions running up the entire 38-story vertical elevation to express the steel core beneath.",
            },
            {
              detail: "PUBLIC PLAZA SETBACK",
              title: "Green Granite Civic Space",
              desc: "Setting the monolithic tower 100 feet back from Park Avenue to create an open public sanctuary in the dense Manhattan grid.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-[#211E1B] border border-[#3D352F] space-y-2 hover:border-[#D4AF37] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider block font-bold">
                {card.detail}
              </span>
              <h3 className="text-base font-medium uppercase text-white">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#38322D] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest">
          <span>GOD IS IN THE DETAILS</span>
          <span>THE CANON OF MID-CENTURY CORPORATE ARCHITECTURE</span>
        </footer>
      </div>
    </div>
  );
};
