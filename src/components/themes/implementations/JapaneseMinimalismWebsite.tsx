"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const JapaneseMinimalismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF8F5] text-[#2C2E33] font-serif selection:bg-[#4A4E57] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#2C2E33] text-[#FAF8F5] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-neutral-600 transition-all shadow-sm"
        >
          ← APPOSITORY // MA-MINIMAL
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-20">
        <header className="space-y-6 pt-10">
          <div className="flex justify-between items-center text-[10px] font-sans text-neutral-500 uppercase tracking-[0.5em]">
            <span>THE PHILOSOPHY OF MA (間) // SUKIYA TEAHOUSE</span>
            <span>TATAMI: 4.5 MAT PROPORTION</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-[#2C2E33] leading-none">
            Ma &amp;<br /><span className="text-neutral-500 font-light">Hinoki Cypress</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed font-sans font-light">
            Translucent shoji screens diffusing morning garden light, untreated hinoki cypress floorboards planed with a hand kanna, and the profound eloquence of negative space.
          </p>
        </header>

        {/* Traditional Japanese Spatial Concepts */}
        <div className={`grid gap-12 border-t border-[#E8E2D8] pt-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              concept: "間 // MA",
              title: "The Meaningful Void",
              desc: "The intentional interval between objects, notes, and moments that gives shape and resonance to the whole.",
            },
            {
              concept: "障子 // SHOJI",
              title: "Diffused Washi Screen",
              desc: "Mulberry bark paper stretched over a delicate cedar lattice grid, softening harsh direct sun into gentle ambient glow.",
            },
            {
              concept: "床の間 // TOKONOMA",
              title: "Contemplative Alcove",
              desc: "Elevated sacred niche holding a single hanging sumi-e calligraphy scroll and a seasonal wildflower ceramic chabana.",
            },
          ].map((item) => (
            <div key={item.concept} className="space-y-3">
              <span className="text-xs font-sans text-[#8C7A68] block font-bold">{item.concept}</span>
              <h3 className="text-base font-light text-[#2C2E33] uppercase tracking-wider">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E8E2D8] pt-6 flex justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest">
          <span>SUKIYA-STYLE CARPENTRY // WITHOUT NAILS</span>
          <span>REVERENCE FOR IMPERMANENCE &amp; SILENCE</span>
        </footer>
      </div>
    </div>
  );
};
