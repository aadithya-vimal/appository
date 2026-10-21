"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const NewWaveTypographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-black font-sans selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#FF007F] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // WEINGART-NEW-WAVE
        </a>
      )}

      {/* Stepped rules & halftone pattern */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-[#FFDE59] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#00F0FF] relative">
          <div className="flex justify-between items-center text-xs font-mono text-black uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>WOLFGANG WEINGART // BASEL SCHOOL EXPERIMENTAL TYPOGRAPHY</span>
            <span>1974 · STEPPED RULES &amp; HALFTONES</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-widest text-black leading-none">
            W I D E<br /><span className="text-[#FF007F]">S P A C E</span>
          </h1>

          <p className="text-xs sm:text-sm text-black max-w-xl leading-relaxed font-mono font-bold">
            Rebelling against strict Swiss orthography from within: deliberately loose letterspacing, stepped diagonal halftone rules, film sandwiching, and typographic layered spatial depth.
          </p>
        </header>

        {/* New Wave Graphic Innovations */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              innov: "STEPPED RULES // WEINGART",
              title: "Staircase Graphic Bars",
              desc: "Heavy black horizontal and diagonal rules stepped down like typographic staircases to interrupt reading rhythm.",
            },
            {
              innov: "HALFTONE SCREENS // BASEL",
              title: "Overlapping Film Negatives",
              desc: "Physically sandwiching multiple lithographic film layers on the darkroom contact frame before burning the plate.",
            },
            {
              innov: "HYBRID CALIFORNIAN // GREIMAN",
              title: "April Greiman Trans-Media",
              desc: "Integrating Macintosh 128K bitmap pixel typography with video screen captures and 3D architectural wireframes.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-3 border-black space-y-2 shadow-[6px_6px_0px_#FF007F] hover:scale-105 transition-transform"
            >
              <span className="text-[10px] font-mono text-[#00A86B] font-black uppercase block">
                {item.innov}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-700 leading-relaxed font-sans font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-4 border-black pt-6 flex flex-wrap justify-between text-xs font-mono text-black uppercase tracking-widest font-black">
          <span>THE SWISS PUNK TYPOGRAPHY EXPLOSION</span>
          <span>RULES ARE MADE TO BE SYSTEMATICALLY DECONSTRUCTED</span>
        </footer>
      </div>
    </div>
  );
};
