"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Zap, Flame } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const NinetiesWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#181C16] text-[#E0E8D8] font-sans selection:bg-[#9E2A2B] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="90s" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Grunge distressed layout */}
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-4 border-black p-8 sm:p-12 bg-[#222820] shadow-[8px_8px_0px_#9E2A2B] space-y-4">
          <div className="flex justify-between items-center text-xs font-mono text-[#C9A227] uppercase tracking-widest font-black border-b border-neutral-700 pb-3">
            <span>PACIFIC NORTHWEST // SUB POP RECORDING CO.</span>
            <span>SEATTLE · 1991</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter text-white drop-shadow-[4px_4px_0px_#000]">
            Grunge &amp; Static
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-mono">
            Heavy fuzz pedals, drop-D tuning, flannel button-downs, Xeroxed photocopier fanzines, Ray Gun deconstructed typography, and basement analog distortion.
          </p>
        </header>

        {/* 90s Alternative Cultural Cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Big Muff Fuzz Pedal",
              spec: "ELECTRO-HARMONIX",
              desc: "Sustained wall of fuzzy harmonic feedback pushing vintage tube amplifier stacks to thermal meltdown.",
            },
            {
              title: "David Carson Ray Gun",
              spec: "DECONSTRUCTED TYPE",
              desc: "Illegible letterforms, overlapping leading, upside-down text columns, and radical anti-grid graphic design.",
            },
            {
              title: "Cassette 4-Track Tascam",
              spec: "PORTASTUDIO 424",
              desc: "Lo-fi cassette tape hiss recorded in wet basement garages with smudged felt-tip track labels.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#1F251D] border-2 border-black space-y-2 shadow-[4px_4px_0px_#C9A227]"
            >
              <span className="text-[10px] font-mono text-[#C9A227] font-black uppercase block">
                {item.spec}
              </span>
              <h3 className="text-xl font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="90s" footerNote={"SMELLS LIKE REVOLUTION ANALOG MASTERTAPE 1/4-INCH REEL"} />
    </div>
  );
};
