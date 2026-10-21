"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hammer, Compass, Sparkles, Sliders } from "lucide-react";

export const CraftMakerWorkshopWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#18110D] text-[#EFE4D6] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#D4AF37] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // KANNA-WOODWORK
        </a>
      )}

      {/* Warm oak timber workshop texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#543822] bg-[#24170E] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#D4AF37] uppercase tracking-[0.3em] font-bold border-b border-[#3D2614] pb-3">
            <span>MASTER JOINERY WORKSHOP // JAPANESE KANNA HAND PLANE</span>
            <span className="text-amber-300">SHAVING THICKNESS: 9 MICRONS (TRANSLUCENT)</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Dovetail Joints &amp;<br /><span className="text-[#D4AF37] not-italic font-normal">Curly Shavings</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Pulling laminated white oak hand planes to produce gossamer ribbons of wood so thin they float on air, cutting interlocking blind dovetails with Japanese dozuki pull saws, and finishing with pure walnut oil.
          </p>
        </header>

        {/* Traditional Woodcraft Disciplines */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              technique: "HAND-CUT DOVETAIL JOINTS",
              tool: "Dozuki Pull Saw & Bench Chisel",
              desc: "Interlocking wooden pins and tails cut to friction-fit perfection with zero nails or screws, standing strong for centuries.",
            },
            {
              technique: "JAPANESE KANNA FINISHING",
              tool: "White Oak Block & Blue Steel Blade",
              desc: "Leaving wood fibers compressed and glassy smooth under the sharp iron blade without ever touching coarse sandpaper.",
            },
            {
              technique: "ORGANIC BEESWAX BURNISH",
              tool: "Boiled Linseed Oil & Beeswax",
              desc: "Deep penetrating natural oils bringing out the golden chatoyancy of quartersawn white oak medullary rays.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#1D120B] border border-[#543822] space-y-2 hover:border-[#D4AF37] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.tool}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.technique}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3D2614] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE SOUL OF THE TREE LIVES ON IN THE CRAFT // SHOKUNIN PHILOSOPHY</span>
          <span>NO SANDPAPER USED ON THIS BENCH</span>
        </footer>
      </div>
    </div>
  );
};
