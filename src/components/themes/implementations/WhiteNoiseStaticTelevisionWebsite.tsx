"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tv, Sparkles, Compass, Volume2, Radio } from "lucide-react";

export const WhiteNoiseStaticTelevisionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#F5F5F5] font-mono selection:bg-white selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-white text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-neutral-400 transition-all shadow-md"
        >
          ← APPOSITORY // BIG-BANG-CMB-SNOW
        </a>
      )}

      {/* Untuned TV static snow container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-neutral-600 bg-[#0E0E0E] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-neutral-800 pb-3">
            <span>ANTENNA CHANNEL 03 // UN-TUNED ANALOG RF SPECTRUM SNOW</span>
            <span className="text-neutral-400">1% COSMIC MICROWAVE BACKGROUND RADIATION</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            White Noise &amp;<br /><span className="text-neutral-400">Cosmic Snow</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Salt-and-pepper thermal electron noise dancing across the phosphor screen, capturing thermal receiver hiss and remnant photons traveling 13.8 billion years across the universe from the Big Bang.
          </p>
        </header>

        {/* Static Noise Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "2.725 K", label: "CMB Temperature", sub: "Cosmic Relic Radiation" },
            { metric: "GAUSSIAN", label: "Noise Distribution", sub: "Uniform Spectral Density" },
            { metric: "4.0 MHZ", label: "NTSC Bandwidth", sub: "Luma White Noise Floor" },
            { metric: "0 CARRIER", label: "Sync Lock Lost", sub: "Free-Running Multivibrator" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#121212] border border-neutral-800 space-y-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-base sm:text-lg font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-500 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Noise Phenomena */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              phenom: "THERMAL JOHNSON NOISE",
              desc: "Thermal agitation of electrons inside RF receiver resistors generating white static independent of external signal input.",
            },
            {
              phenom: "THE PHOSPHOR HISS",
              desc: "Random electron impacts firing thousands of microscopic phosphor dots across the shadow mask at 60 frames per second.",
            },
            {
              phenom: "THE ECHO OF CREATION",
              desc: "Arno Penzias and Robert Wilson 1965 Bell Labs discovery of the cosmic microwave background antenna hiss.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#121212] border border-neutral-800 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.phenom}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>BELL LABORATORIES CRAWFORD HILL CMB ARCHIVE 1965</span>
          <span>THE UNIVERSE STILL SPEAKS IN ANALOG STATIC</span>
        </footer>
      </div>
    </div>
  );
};
