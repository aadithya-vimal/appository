"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Type, Sparkles, Compass, Scissors } from "lucide-react";

export const BrokenDeconstructedTypographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E6] text-[#141416] font-sans selection:bg-[#DC2626] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#141416] text-[#FAF5E6] text-[10px] uppercase tracking-[0.25em] font-black hover:bg-[#DC2626] transition-all shadow-md rotate-[-3deg]"
        >
          ← APPOSITORY // DAVID-CARSON-RAYGUN
        </a>
      )}

      {/* Deconstructed grunge editorial layout */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#141416] bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#DC2626] relative rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#DC2626] uppercase tracking-[0.3em] font-black border-b-2 border-[#141416] pb-3">
            <span>DAVID CARSON // RAY GUN MAGAZINE · ISSUE 18 GRUNGE TYPOGRAPHY</span>
            <span className="text-[#141416]">DON'T MISTAKE LEGIBILITY FOR COMMUNICATION</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-[#141416] leading-none">
            Fractured Type &amp;<br /><span className="text-[#DC2626] inline-block skew-x-[-12deg] translate-x-2">Broken Baseline</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Slicing serif and sans-serif letterforms in half, stacking overlapping baselines, running text vertically off the edge of the trim, and expressing raw emotional rhythm over rigid corporate legibility.
          </p>
        </header>

        {/* Deconstructed Typographic Experiments */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              manifesto: "THE DINGBAT EXPERIMENT",
              desc: "Setting an entire boring celebrity interview in Zapf Dingbats font because the text had nothing interesting to say.",
            },
            {
              manifesto: "NEGATIVE LEADING OVERLAPS",
              desc: "Collapsing line spacing to zero so ascending and descending strokes collide into expressive abstract architectural textures.",
            },
            {
              manifesto: "SHEARED KERNING AXES",
              desc: "Manually staggering individual letters across erratic diagonal baselines to communicate the velocity of alternative rock music.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-[#141416] space-y-2 shadow-[4px_4px_0px_#141416] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <span className="text-[10px] font-mono text-[#DC2626] uppercase tracking-wider block font-bold">
                RAY GUN RULE
              </span>
              <h3 className="text-base font-bold uppercase text-[#141416]">{item.manifesto}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#141416] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE END OF PRINT // MARSHALL MCLUHAN THE MEDIUM IS THE MESSAGE</span>
          <span>PRINTED ON HEAVY UNCOATED MATTE NEWSPRINT</span>
        </footer>
      </div>
    </div>
  );
};
