"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";

export const InternationalTypographicStyle2Website: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#FF3333] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF3333] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-black transition-all shadow-md"
        >
          ← APPOSITORY // GERSTNER-PROGRAMM
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-6 pt-8 border-b-4 border-black pb-12">
          <div className="flex justify-between items-center text-xs font-mono uppercase tracking-[0.3em] font-bold text-[#FF3333]">
            <span>KARL GERSTNER // PROGRAMME DRAFTING (DESIGNING PROGRAMMES)</span>
            <span className="text-black">ZÜRICH · 1964</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black tracking-tighter text-black uppercase leading-none">
            Programme<br />Entwerfen
          </h1>

          <p className="text-sm sm:text-base text-neutral-800 max-w-xl leading-relaxed font-medium">
            To design programmes is to establish a systematic set of combinatorial rules from which solutions generate themselves with rigorous objective necessity.
          </p>
        </header>

        {/* 12-Column Combinatorial Matrix Grid */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              matrix: "CRITERION I // PROPORTION",
              rule: "Modular Scale Ratio (1:√2)",
              desc: "DIN 476 paper standard where folding the sheet in half yields an identical proportional rectangle.",
            },
            {
              matrix: "CRITERION II // HIERARCHY",
              rule: "Strict Weight Progression",
              desc: "Light, Regular, Medium, and Bold sizes derived mathematically to eliminate arbitrary aesthetic guesswork.",
            },
            {
              matrix: "CRITERION III // INTEGRITY",
              rule: "Asymmetrical Tectonic Balance",
              desc: "Active counter-weighting of large display headlines against tight flush-left body paragraphs across white gutters.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-2 border-t-2 border-black pt-4">
              <span className="text-[10px] font-mono text-[#FF3333] uppercase tracking-wider block font-bold">
                {item.matrix}
              </span>
              <h3 className="text-lg font-black uppercase text-black">{item.rule}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-normal">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-black pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>DIE NEUE GRAPHIK // THE NEW GRAPHIC DESIGN</span>
          <span>MAX BILL, RICHARD PAUL LOHSE, KARL GERSTNER</span>
        </footer>
      </div>
    </div>
  );
};
