"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Volume2, Zap, Radio, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const NightclubBerlinWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#060608] text-[#EDEAF4] font-mono selection:bg-[#DC2626] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="nightclub" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Industrial concrete subterranean dancefloor */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-white bg-[#101014] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#DC2626] relative">
          <div className="flex justify-between items-center text-xs text-[#DC2626] uppercase tracking-[0.3em] font-black border-b-2 border-white pb-3">
            <span>KLUBNACHT RUNNING // FRIDAY 23:59 TO MONDAY 12:00</span>
            <span className="text-white">FUNKTION-ONE SOUND SYSTEM</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Sub-Bass &amp;<br /><span className="text-[#DC2626]">Strobe Pulse</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-bold">
            No photos allowed inside. Black stickers covering mobile camera lenses. 142 beats per minute industrial four-on-the-floor kick drums resonating through former thermal power station concrete.
          </p>
        </header>

        {/* Dancefloor Timetable */}
        <div className="border-2 border-white rounded-2xl bg-[#0D0D11] p-6 space-y-4">
          <div className="flex justify-between text-xs font-black uppercase text-[#DC2626] border-b border-neutral-800 pb-2">
            <span>MAIN FLOOR RUNNING ORDER</span>
            <span>TEMPO: 142 - 146 BPM</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            {[
              { time: "00:00 - 04:00", dj: "MARCEL DETTMANN", style: "Hypnotic Industrial Techno · Roland TR-909" },
              { time: "04:00 - 08:00", dj: "BEN KLOCK", style: "Deep Sub-Bass Tension · Modular Synth Racks" },
              { time: "08:00 - 12:00", dj: "DAX J", style: "Relentless UK Fast Rave · 3-Deck Vinyl Mixing" },
            ].map((slot, i) => (
              <div key={i} className="flex flex-wrap justify-between items-center p-3 bg-[#15151C] border border-neutral-800 rounded">
                <div>
                  <span className="text-neutral-400 block sm:inline sm:mr-4">{slot.time}</span>
                  <span className="text-base font-black text-white">{slot.dj}</span>
                </div>
                <div className="text-[11px] text-neutral-400 font-sans">{slot.style}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="nightclub" footerNote={"DOOR POLICY: STRICT SELECTION // RESPECT THE SPACE DECIBEL LIMIT: 108 DB RMS AT SWEET SPOT"} />
    </div>
  );
};
