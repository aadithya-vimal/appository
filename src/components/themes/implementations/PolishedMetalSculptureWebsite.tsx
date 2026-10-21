"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass, Shield } from "lucide-react";

export const PolishedMetalSculptureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080C14] text-[#F1F5F9] font-sans selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-white to-[#CBD5E1] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#38BDF8] transition-all shadow-[0_0_20px_rgba(255,255,255,0.7)]"
        >
          ← APPOSITORY // CLOUD-GATE-MIRROR
        </a>
      )}

      {/* Seamless mirror-polished curvature reflections */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-white/30 rounded-[40px] bg-gradient-to-b from-white/10 to-transparent backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#38BDF8] uppercase tracking-[0.3em] font-bold border-b border-white/10 pb-3">
            <span>ANISH KAPOOR // CLOUD GATE MILLENNIUM PARK CHICAGO</span>
            <span className="text-white">168 SEAMLESS WELDED STAINLESS PLATES</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Seamless Polish &amp;<br /><span className="text-[#38BDF8] font-extralight italic">Curved Sky</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-light">
            One hundred tons of liquid-smooth 316 stainless steel ground with diamond abrasive belts and buffed to a zero-micron optical mirror, swallowing Chicago's skyline and sky clouds into an endless elliptical concave belly.
          </p>
        </header>

        {/* Precision Polish Specifications */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              metric: "#8 NON-DIRECTIONAL MIRROR",
              spec: "Zero Visible Seam Lines",
              desc: "Every welded plate joint ground flush and buffed with ceramic rouge paste until the human eye cannot detect a single transition line.",
            },
            {
              metric: "CONCAVE OMPHALOS CAVITY",
              spec: "Distorted Gravitational Reflections",
              desc: "Visitors standing inside the 12-foot central arch see their reflections multiplied and warped into infinite curved celestial patterns.",
            },
            {
              metric: "INTERNAL TRUSS SKELETON",
              spec: "Thermal Expansion Gimbals",
              desc: "Flexible tie-rods allowing the stainless shell to expand and contract by inches between freezing lake winters and scorching summer heat.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/[0.04] border border-white/20 backdrop-blur-xl space-y-2 hover:border-[#38BDF8] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.spec}
              </span>
              <h3 className="text-base font-semibold text-white">{item.metric}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">
          <span>SURFACE ROUGHNESS RA LESS THAN 0.05 MICRONS // OPTICAL GRADE MIRROR</span>
          <span>THE SKY IS BROUGHT DOWN TO THE EARTH</span>
        </footer>
      </div>
    </div>
  );
};
