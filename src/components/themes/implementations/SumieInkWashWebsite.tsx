"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass } from "lucide-react";

export const SumieInkWashWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5EB] text-[#1D1B18] font-serif selection:bg-[#DC2626] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#1D1B18] text-[#FAF5EB] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#DC2626] transition-all shadow-md"
        >
          ← APPOSITORY // SUMI-E-PINE-SOOT
        </a>
      )}

      {/* Absorbent Xuan rice paper texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#1D1B18] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-neutral-500 uppercase tracking-[0.3em] font-bold">
            <span>THE FOUR TREASURES OF THE STUDY // PINE SOOT INKSTICK &amp; XUAN PAPER</span>
            <span className="text-[#DC2626]">VERMILION CINNABAR SEAL AFFIXED</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#1D1B18] leading-none">
            Pine Soot &amp;<br /><span className="text-neutral-500 not-italic font-normal">Flying White</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Grinding solid pine soot against stone with drops of well water. Once the horsehair brush touches wet rice paper, there is no erasing, no correction—only the irreversible breath of the present moment.
          </p>
        </header>

        {/* The Five Colors of Ink */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              tone: "JIAO (BURNT PITCH BLACK)",
              spirit: "The Rocks & Ancient Trunks",
              desc: "Unthinned pure soot ink straight from the stone well, absorbing light completely like midnight obsidian.",
            },
            {
              tone: "NONG (DENSE HEAVY INK)",
              spirit: "Bamboo Knots & Pine Needles",
              desc: "Crisp calligraphic precision defining structural contours with decisive energetic velocity.",
            },
            {
              tone: "DAN (FAINT MISTY WASH)",
              spirit: "Distant Mountain Peaks & Clouds",
              desc: "Generously diluted with clear water, spreading softly into paper fibers to simulate rain-drenched mountain passes.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#DDD3C2] space-y-2 shadow-sm hover:border-[#1D1B18] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#DC2626] uppercase tracking-wider block font-bold">
                {item.tone}
              </span>
              <h3 className="text-xl font-normal italic text-[#1D1B18]">{item.spirit}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#DDD3C2] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>SESSHŪ TŌYŌ // THE POETRY OF EMPTINESS AND SPACE</span>
          <span>WHITE PAPER IS NOT EMPTY; IT IS FULL OF POTENTIAL</span>
        </footer>
      </div>
    </div>
  );
};
