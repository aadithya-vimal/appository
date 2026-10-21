"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Radio, Flame, Sparkles } from "lucide-react";

export const GrungeDesignWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1C1A17] text-[#D8D2C6] font-mono selection:bg-[#B36B39] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#B36B39] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // CARSON-RAY-GUN
        </a>
      )}

      {/* Scratched vinyl and distressed paper texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#3D352E] bg-[#27231E] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#B36B39] relative rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs text-[#B36B39] uppercase tracking-[0.3em] font-black border-b border-[#3D352E] pb-3">
            <span>DAVID CARSON // RAY GUN MAGAZINE · SANTA MONICA 1994</span>
            <span className="text-neutral-400">DON'T MISTAKE LEGIBILITY FOR COMMUNICATION</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-white drop-shadow-[4px_4px_0px_#B36B39] leading-none">
            Ray Gun &amp;<br /><span className="text-[#B36B39] line-through">Distortion</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#B0A798] max-w-xl leading-relaxed">
            "Don't confuse legibility with communication. Just because something is legible doesn't mean it communicates, and more importantly, doesn't mean it communicates the right thing."
          </p>
        </header>

        {/* Ray Gun Design Landmarks */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              issue: "THE BRYAN FERRY INTERVIEW",
              feat: "Entire Article Set in Zapf Dingbats",
              desc: "Carson found the interview so boring he famously laid out the entire four-page feature text entirely in Zapf Dingbats symbols.",
            },
            {
              issue: "OVERLAPPING SLICE TRACKS",
              feat: "Negative Leading Collisions",
              desc: "Headline text lines printed on top of each other with negative leading, colliding into a dark mass of emotional ink.",
            },
            {
              issue: "SEATTLE CASSETTE FUZZ",
              feat: "Sub Pop Soundgarden Aesthetics",
              desc: "Distressed half-tone film scratches, muddy photocopied vinyl labels, and peeling band flyers pasted on telephone poles.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 bg-[#231F1B] border-2 border-[#3D352E] space-y-2 shadow-[6px_6px_0px_#000] ${
                i === 0 ? "rotate-[-1deg]" : i === 1 ? "rotate-[1.5deg]" : "rotate-[-1.5deg]"
              }`}
            >
              <span className="text-[10px] text-[#B36B39] font-black uppercase block">
                {item.feat}
              </span>
              <h3 className="text-base font-black uppercase text-white">{item.issue}</h3>
              <p className="text-xs text-[#B0A798] leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#3D352E] pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-black">
          <span>THE END OF PRINT // LEWIS BLACKWELL &amp; DAVID CARSON</span>
          <span>INTUITIVE VISUAL COMMUNICATION</span>
        </footer>
      </div>
    </div>
  );
};
