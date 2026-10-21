"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Sparkles, Music } from "lucide-react";

export const SeventiesWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F5E6CC] text-[#3D2314] font-serif selection:bg-[#D35400] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D35400] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#3D2314] transition-all shadow-md"
        >
          ← APPOSITORY // SEVENTIES
        </a>
      )}

      {/* Groovy 70s Rainbow Waves */}
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-4 border-[#3D2314] rounded-3xl bg-[#E8C597] p-8 sm:p-12 space-y-4 shadow-[8px_8px_0px_#3D2314]">
          <div className="flex justify-between items-center text-xs font-mono text-[#7D441D] uppercase tracking-[0.3em] font-black border-b-2 border-[#3D2314]/30 pb-3">
            <span>SOUL DISCO REVIVAL // 33⅓ RPM STEREO LP</span>
            <span>STAX &amp; MOTOWN 1974</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#3D2314] leading-none">
            Groovy Funk
          </h1>

          <p className="text-xs sm:text-sm text-[#5C371E] max-w-xl leading-relaxed font-sans font-bold">
            Avocado green, harvest gold, burnt umber, undulating Cooper Black lettering, analog Hammond B3 organ vibrato, and lush Philadelphia string sections.
          </p>
        </header>

        {/* 70s Soul Tracklist */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              side: "SIDE A // TRACK 01",
              title: "Superfly Strut",
              desc: "Wah-wah rhythm guitar over a syncopated clavinet riff and warm live horn brass stabs.",
            },
            {
              side: "SIDE A // TRACK 02",
              title: "Harvest Gold Sunset",
              desc: "Mellow Rhodes electric piano ballad with acoustic 12-string fingerpicking and warm tape saturation.",
            },
            {
              side: "SIDE A // TRACK 03",
              title: "Boogie Down Boulevard",
              desc: "Four-on-the-floor disco kick drum with sweeping phased hi-hats and octave basslines.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border-3 border-[#3D2314] space-y-2 shadow-[6px_6px_0px_#D35400]"
            >
              <span className="text-[10px] font-mono text-[#D35400] font-black uppercase block">
                {item.side}
              </span>
              <h3 className="text-xl font-black uppercase text-[#3D2314]">{item.title}</h3>
              <p className="text-xs text-[#5C371E] leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#3D2314] pt-4 flex flex-wrap justify-between text-xs text-[#7D441D] uppercase tracking-widest font-black">
          <span>PEACE, LOVE &amp; SOUL</span>
          <span>MASTERED AT ELECTRIC LADYLAND STUDIOS</span>
        </footer>
      </div>
    </div>
  );
};
