"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const FutureMinimalismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08090C] text-[#F3F4F6] font-mono selection:bg-white selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white text-black text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-neutral-300 transition-all shadow-md"
        >
          ← APPOSITORY // FUTURE-MIN
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-20">
        <header className="space-y-6 pt-8">
          <div className="flex justify-between items-center text-[10px] text-neutral-400 uppercase tracking-[0.5em]">
            <span>SYSTEM 00 // POST-CHROME</span>
            <span>RATIO: 1.618</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-white leading-none">
            Void &amp;<br />Datum
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed font-light">
            When all computational infrastructure recedes into the walls, interface becomes pure spatial presence. No buttons. No borders. Only alignment and intention.
          </p>
        </header>

        <div className={`grid gap-12 border-t border-neutral-800 pt-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              index: "01",
              title: "Passive Field",
              desc: "Sensory surface awakening only when user gaze intersects with actionable coordinate plane.",
            },
            {
              index: "02",
              title: "Monolithic Restraint",
              desc: "Elimination of UI borders, dropshadows, and skeumorphic metaphors in favor of spatial weight.",
            },
            {
              index: "03",
              title: "Zero-Latency Glow",
              desc: "Direct sub-retinal optical excitation bypassing physical glass screens entirely.",
            },
          ].map((item) => (
            <div key={item.index} className="space-y-3">
              <span className="text-[10px] text-neutral-400 block">{item.index}</span>
              <h3 className="text-lg font-light text-white uppercase tracking-wider">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex justify-between text-xs text-neutral-400 uppercase tracking-widest">
          <span>DIMENSIONAL ANCHOR: LOCAL CEILING DATUM</span>
          <span>EMISSION SPECTRUM: 5000K NATURAL</span>
        </footer>
      </div>
    </div>
  );
};
