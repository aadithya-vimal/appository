"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Sparkles, Compass, Sun } from "lucide-react";

export const LightGlassFrostWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#EEF2F6] via-[#F8FAFC] to-[#E0E7FF] text-[#1E293B] font-sans selection:bg-cyan-100 selection:text-[#0369A1] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-xl border border-white/40 text-slate-800 text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // FROSTED-PRISM
        </a>
      )}

      {/* Floating luminous pastel background orbs */}
      <div className="fixed top-10 right-10 w-96 h-96 rounded-full bg-cyan-200/40 blur-[100px] pointer-events-none" />
      <div className="fixed bottom-10 left-10 w-96 h-96 rounded-full bg-purple-200/40 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="border border-white/60 rounded-[36px] bg-white/70 backdrop-blur-2xl p-8 sm:p-14 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
          <div className="flex justify-between items-center text-xs font-mono text-[#0284C7] uppercase tracking-[0.3em] font-bold border-b border-white/60 pb-3">
            <span>OPTICAL ACRYLIC ARCHITECTURE // LIGHT FROSTED GLASS</span>
            <span className="text-slate-500">REFRACTIVE INDEX: 1.52 (CROWN GLASS)</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-[#0F172A] leading-none">
            Frosted Glass &amp;<br /><span className="text-[#0284C7] font-extralight italic">Prism Caustics</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed font-light">
            Translucent frosted acrylic panels suspended in spatial layers, diffuse highlights catching chamfered bevels, and subtle rainbow caustics dancing beneath bright ambient daylight.
          </p>
        </header>

        {/* Luminous Light Glass Panes */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              panel: "FROSTED CONTROL SLAB",
              blur: "32px Gaussian Backdrop",
              desc: "Gently softening complex underlying background imagery while maintaining high foreground typographic contrast.",
            },
            {
              panel: "CHAMFERED PRISM BEVEL",
              blur: "45° Diamond Edge Cut",
              desc: "Refracting ambient sunlight into subtle micro-rainbow chromatic fringes along the outer bounding perimeter.",
            },
            {
              panel: "SPECULAR HIGHLIGHT RIM",
              blur: "1px Pure White Border Gradient",
              desc: "Simulating light hitting the top edge of real physical tempered glass sheets in high-end industrial design.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/60 border border-white/80 backdrop-blur-xl space-y-2 shadow-sm hover:border-white transition-colors"
            >
              <span className="text-[10px] font-mono text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.blur}
              </span>
              <h3 className="text-base font-semibold text-[#0F172A]">{item.panel}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/60 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">
          <span>APPLE VISIONOS LIGHT APPEARANCE HUMAN INTERFACE GUIDELINES</span>
          <span>HARDWARE REAL-TIME RAY MARCHED CAUSTICS</span>
        </footer>
      </div>
    </div>
  );
};
