"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Moon, Sparkles, Compass, Clock } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MidnightDeepWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050711] text-[#E0E7FF] font-serif selection:bg-[#312E81] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="midnight" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Deep twilight star constellation gradient */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-indigo-900/50 rounded-[36px] bg-[#0A0E22]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-sans text-indigo-300 uppercase tracking-[0.3em] font-bold border-b border-indigo-900/40 pb-3">
            <span>CHRONOBIOLOGY CIRCADIAN NOCTURNE // HOUR: 00:00 MIDNIGHT</span>
            <span className="text-indigo-400">MELATONIN SURGE ACTIVE</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-extralight italic tracking-tight text-white leading-none">
            The Midnight<br /><span className="text-indigo-300 font-light">Hour</span>
          </h1>

          <p className="text-xs sm:text-sm text-indigo-200/70 max-w-md leading-relaxed font-sans font-light">
            When the city sleeps and the stars claim the sky. A quiet sanctuary for nocturnal thoughts, slow reading, deep contemplation, and the silver glow of midnight.
          </p>
        </header>

        {/* Circadian Nocturnal Hours */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              hour: "00:00 // THE WITCHING THRESHOLD",
              title: "Alpha Brainwave Transition",
              desc: "Cortisol drops to baseline minimum while pineal gland melatonin secretion crosses peak concentration thresholds.",
            },
            {
              hour: "02:00 // SLOW-WAVE DELTA REPAIR",
              title: "Cellular DNA Restoration",
              desc: "Deep non-REM stage 3 sleep orchestrating human growth hormone release and cerebral spinal fluid brain cleansing.",
            },
            {
              hour: "04:00 // DREAMS & REM INTEGRATION",
              title: "Memory Consolidation",
              desc: "Vivid emotional dreaming replaying the day's experiences, filing associative insights away for tomorrow's dawn.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#0A0E22] border border-indigo-900/40 space-y-2 shadow-lg hover:border-indigo-400 transition-colors"
            >
              <span className="text-[10px] font-sans text-indigo-400 uppercase tracking-wider block font-bold">
                {item.hour}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.title}</h3>
              <p className="text-xs text-indigo-200/60 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="midnight" footerNote={"THE UNIVERSE BELONGS TO THOSE WHO STAY AWAKE TO HEAR IT SILENCE MEASURED AT 18 DECIBELS"} />
    </div>
  );
};
