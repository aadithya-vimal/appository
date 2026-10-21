"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass, Wind, Trophy } from "lucide-react";

export const SilkRibbonGymnasticsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08040F] text-[#FDF4FF] font-sans selection:bg-[#E11D48] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#E11D48] to-[#F59E0B] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:scale-105 transition-all shadow-[0_0_20px_#E11D48]"
        >
          ← APPOSITORY // OLYMPIC-SILK-RIBBON
        </a>
      )}

      {/* Undulating 3D silk ribbon flows */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-pink-500/30 rounded-[36px] bg-gradient-to-b from-pink-950/20 via-transparent to-transparent backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-[0_0_80px_rgba(225,29,72,0.15)] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#E11D48] uppercase tracking-[0.3em] font-bold border-b border-pink-900/40 pb-3">
            <span>RHYTHMIC GYMNASTICS OLYMPIC APPARATUS // 6-METER DOUBLE-SATIN RIBBON</span>
            <span className="text-amber-300">CONTINUOUS AERODYNAMIC SPIRALS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Double Satin &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E11D48] via-[#F59E0B] to-[#C084FC] font-extralight italic">Flowing Helices</span>
          </h1>

          <p className="text-xs sm:text-sm text-pink-200/80 max-w-xl leading-relaxed font-light">
            Six meters of gossamer double-faced satin flowing in perpetual uninhibited motion, drawing continuous spirals, serpents, and high boomerang tosses through arena air.
          </p>
        </header>

        {/* Ribbon Choreographic Patterns */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              pattern: "TIGHT SPIRAL CYLINDERS",
              rhythm: "High-Frequency Wrist Flick",
              desc: "Creating an unbroken tunnel of tight, compact helical loops suspended horizontally in mid-air around the gymnast's torso.",
            },
            {
              pattern: "SINUOUS SERPENTINE WAVES",
              rhythm: "Lateral Arm Waves on Carpet",
              desc: "Rapid vertical and horizontal undulating sine waves rolling along the full 6-meter length without the fabric ever collapsing.",
            },
            {
              pattern: "HIGH BOOMERANG TOSS",
              rhythm: "Release & Flying Catch",
              desc: "Launching the fiberglass cane 15 meters skyward while performing acrobatic leaps before catching the flying stick tip.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-pink-950/10 border border-pink-500/20 backdrop-blur-xl space-y-2 hover:border-[#E11D48] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.rhythm}
              </span>
              <h3 className="text-base font-semibold text-white">{item.pattern}</h3>
              <p className="text-xs text-pink-200/70 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-pink-900/40 pt-6 flex flex-wrap justify-between text-xs font-mono text-pink-400/50 uppercase tracking-widest font-bold">
          <span>INTERNATIONAL GYMNASTICS FEDERATION (FIG) CODE OF POINTS</span>
          <span>THE RIBBON MUST REMAIN IN CONTINUOUS MOTION THROUGHOUT</span>
        </footer>
      </div>
    </div>
  );
};
