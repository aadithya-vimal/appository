"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Trees, Wind, Compass, Cloud } from "lucide-react";

export const ForestWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0B1710] text-[#E0ECE3] font-serif selection:bg-[#2D5A3A] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#2D5A3A] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-emerald-600 transition-all shadow-md"
        >
          ← APPOSITORY // BOREAL-FOREST
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#2D5A3A]/40 rounded-3xl bg-[#122319] p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-sans text-[#7CAE8B] uppercase tracking-[0.3em] font-bold border-b border-[#2D5A3A]/30 pb-3">
            <span>BOREAL CONIFEROUS CANOPY // PACIFIC CASCADE RANGE</span>
            <span>ELEVATION: 1,840 METERS</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white leading-none">
            Deep Pines &amp;<br /><span className="text-[#7CAE8B]">Mountain Mist</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Douglas fir and western red cedar canopies filtering morning coastal fog, damp moss-draped nurse logs, resinous pine scent, and ancient wilderness silence.
          </p>
        </header>

        {/* Forest Strata */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              strata: "UPPER CANOPY // 80 METERS",
              tree: "Old-Growth Douglas Fir",
              desc: "Five-hundred-year-old crowns sheltering northern spotted owls and catching incoming marine cloud moisture.",
            },
            {
              strata: "UNDERSTORY MOSS & FERNS",
              tree: "Sword Fern & Lichen",
              desc: "Deep green fronds carpeting the forest floor alongside hanging epiphytic usnea bearded lichens.",
            },
            {
              strata: "SOIL SEED BANK",
              tree: "Conifer Seed Cones",
              desc: "Ponderosa and lodgepole pine cones awaiting natural wildfire heat cycles to burst open and regenerate.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#152B1E] border border-[#2D5A3A]/30 space-y-2 shadow-lg hover:border-[#7CAE8B] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#7CAE8B] uppercase tracking-wider block font-bold">
                {item.strata}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.tree}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#2D5A3A]/30 pt-6 flex flex-wrap justify-between text-xs font-sans text-[#7CAE8B]/70 uppercase tracking-widest">
          <span>PROTECTED WILDERNESS RESERVE // ZERO COMMERCIAL LOGGING</span>
          <span>AIR QUALITY INDEX: 002 (PURE)</span>
        </footer>
      </div>
    </div>
  );
};
