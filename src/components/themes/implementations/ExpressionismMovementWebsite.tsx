"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Film, Sparkles, Moon } from "lucide-react";

export const ExpressionismMovementWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080706] text-[#E8E2D8] font-serif selection:bg-[#B3261E] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#B3261E] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md rotate-[-3deg]"
        >
          ← APPOSITORY // CALIGARI-1920
        </a>
      )}

      {/* Crooked expressionist set shadows */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#E8E2D8] bg-[#141210] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#B3261E] relative rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#D4A373] uppercase tracking-[0.3em] font-black border-b border-[#E8E2D8]/40 pb-3">
            <span>DECLA-BIOSCOP BERLIN // DAS CABINET DES DR. CALIGARI</span>
            <span>ROBERT WIENE · 1920</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white drop-shadow-[5px_5px_0px_#B3261E] leading-none">
            Painted Shadows &amp;<br /><span className="text-[#D4A373]">Crooked Walls</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-bold">
            Pointed triangular roofs, distorted perspective lines painted directly onto studio backdrops, Cesare the somnambulist awakening in a coffin, and the madness of post-war authority.
          </p>
        </header>

        {/* Expressionist Masterpieces of Weimar Cinema */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              film: "DAS CABINET DES DR. CALIGARI",
              director: "Robert Wiene · 1920",
              desc: "Hermann Warm and Walter Reimann's jagged sets where actors became moving graphic elements within distorted painted shadows.",
            },
            {
              film: "NOSFERATU, EINE SYMPHONIE",
              director: "F.W. Murnau · 1922",
              desc: "Max Schreck's skeletal Count Orlok casting long, predatory shadows creeping up the bedroom staircase toward Ellen.",
            },
            {
              film: "METROPOLIS (MOLOCH SCENE)",
              director: "Fritz Lang · 1927",
              desc: "Underground workers marching in rigid mechanical synchrony into the blazing, gaping jaws of the industrial furnace god Moloch.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 bg-[#161311] border-2 border-[#E8E2D8] space-y-2 shadow-[6px_6px_0px_#000] ${
                i === 0 ? "rotate-[-1.5deg]" : i === 1 ? "rotate-[1deg]" : "rotate-[-1deg]"
              }`}
            >
              <span className="text-[10px] font-mono text-[#D4A373] font-black uppercase block">
                {item.director}
              </span>
              <h3 className="text-base font-black uppercase text-white">{item.film}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#E8E2D8]/40 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-black">
          <span>THE FILM OF EXPRESSIONISM: EXTERNALIZING PSYCHOSIS</span>
          <span>WEIMAR CINEMA CHIAROSCURO HERITAGE</span>
        </footer>
      </div>
    </div>
  );
};
