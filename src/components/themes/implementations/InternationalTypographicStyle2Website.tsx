"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface InternationalTypographicStyle2WebsiteProps {
  isStandalone?: boolean;
}

const index = [
  {
    n: "01",
    matrix: "CRITERION I // PROPORTION",
    rule: "Modular Scale Ratio (1:√2)",
    desc: "DIN 476 paper standard where folding the sheet in half yields an identical proportional rectangle.",
  },
  {
    n: "02",
    matrix: "CRITERION II // HIERARCHY",
    rule: "Strict Weight Progression",
    desc: "Light, Regular, Medium, and Bold sizes derived mathematically to eliminate arbitrary aesthetic guesswork.",
  },
  {
    n: "03",
    matrix: "CRITERION III // INTEGRITY",
    rule: "Asymmetrical Tectonic Balance",
    desc: "Active counter-weighting of large display headlines against tight flush-left body paragraphs across white gutters.",
  },
  {
    n: "04",
    matrix: "CRITERION IV // TYPE",
    rule: "Neue Haas Grotesk Only",
    desc: "A single sans-serif family carries all functions: display, text, index, and caption duties at defined sizes.",
  },
  {
    n: "05",
    matrix: "CRITERION V // GRID",
    rule: "Six-Field Module",
    desc: "Every text block, rule, and field snaps to the same repeating module; margins derive from the module itself.",
  },
];

const modules = [
  "bg-[#FF3333]",
  "bg-black",
  "bg-white border-2 border-black",
  "bg-black",
  "bg-[#FF3333]",
  "bg-white border-2 border-black",
  "bg-white border-2 border-black",
  "bg-[#FF3333]",
  "bg-black",
];

export const InternationalTypographicStyle2Website: React.FC<InternationalTypographicStyle2WebsiteProps> = ({ isStandalone = false }) => {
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

      <div className="max-w-5xl mx-auto pt-12">
        <div className="border-2 border-black">
          <div className={`grid ${isMobileView ? "grid-cols-1" : "grid-cols-4"} border-b-2 border-black`}>
            {["KARL GERSTNER", "PROGRAMME DRAFTING", "ZÜRICH · 1964", "SHEET 1 / 1"].map((cell, i) => (
              <div
                key={cell}
                className={`px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] font-bold ${
                  i < 3 ? "border-black" : ""
                } ${!isMobileView && i < 3 ? "border-r-2" : ""} ${i === 2 ? "text-[#FF3333]" : "text-black"}`}
              >
                {cell}
              </div>
            ))}
          </div>

          <div className={`grid ${isMobileView ? "grid-cols-1" : "grid-cols-[1fr_auto]"} border-b-2 border-black`}>
            <div className="p-8 sm:p-12 space-y-6">
              <h1 className="text-5xl sm:text-8xl font-black tracking-tighter uppercase leading-none">
                Programme
                <br />
                <span className="text-[#FF3333]">Entwerfen</span>
              </h1>
              <p className="text-sm sm:text-base text-neutral-800 max-w-xl leading-relaxed font-medium">
                To design programmes is to establish a systematic set of combinatorial rules from which solutions generate themselves with rigorous objective necessity.
              </p>
            </div>
            <div className={`${isMobileView ? "border-t-2" : "border-l-2"} border-black p-6 flex flex-col justify-between gap-6 min-w-[200px]`}>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] font-bold text-neutral-500">
                PROGRAMME MATRIX
              </span>
              <div className={`grid ${isMobileView ? "grid-cols-3" : "grid-cols-3"} gap-1.5 w-32`}>
                {modules.map((tone, i) => (
                  <div key={i} className={`aspect-square ${tone}`} />
                ))}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] font-bold text-[#FF3333]">
                3 × 3 MODULE
              </span>
            </div>
          </div>

          <div className={`grid grid-cols-[3.5rem_1fr] sm:grid-cols-[5rem_14rem_1fr] ${isMobileView ? "" : ""} text-[10px] font-mono uppercase tracking-[0.2em] font-bold text-neutral-500 border-b-2 border-black`}>
            <div className="px-4 py-2 border-r-2 border-black">IDX</div>
            <div className="px-4 py-2 border-r-2 border-black">CRITERION</div>
            <div className="px-4 py-2 hidden sm:block">STATEMENT</div>
            <div className="px-4 py-2 sm:hidden col-span-2 border-t border-black">STATEMENT</div>
          </div>

          <ol>
            {index.map((item) => (
              <li
                key={item.n}
                className={`grid ${isMobileView ? "grid-cols-[3.5rem_1fr]" : "grid-cols-[5rem_14rem_1fr]"} border-b-2 border-black last:border-b-0 hover:bg-[#FF3333] hover:text-white group transition-colors`}
              >
                <div className="px-4 py-5 text-xl sm:text-2xl font-black text-[#FF3333] group-hover:text-white border-r-2 border-black">
                  {item.n}
                </div>
                <div className="px-4 py-5 border-r-2 border-black space-y-1">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-neutral-500 group-hover:text-white/80 block">
                    {item.matrix}
                  </span>
                  <h3 className="text-sm sm:text-base font-black uppercase leading-tight">{item.rule}</h3>
                </div>
                <div className="px-4 py-5 col-span-2 sm:col-span-1 border-t-2 sm:border-t-0 border-black">
                  <p className="text-xs text-neutral-600 group-hover:text-white/90 leading-relaxed font-normal">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <footer className="border-t-2 border-black mt-0 pt-6 flex flex-wrap justify-between gap-2 text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>DIE NEUE GRAPHIK // THE NEW GRAPHIC DESIGN</span>
          <span>MAX BILL, RICHARD PAUL LOHSE, KARL GERSTNER</span>
        </footer>
      </div>
    </div>
  );
};
