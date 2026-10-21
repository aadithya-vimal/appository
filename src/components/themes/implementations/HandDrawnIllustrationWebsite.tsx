"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Edit3, Sparkles, Feather, Palette } from "lucide-react";

export const HandDrawnIllustrationWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF6ED] text-[#1F1E1B] font-serif selection:bg-[#FDE047] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#1F1E1B] text-[#FAF6ED] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#E11D48] transition-all shadow-md rotate-[-1deg]"
        >
          ← APPOSITORY // QUENTIN-DIP-PEN
        </a>
      )}

      {/* Expressive scratchy ink and watercolor splatters */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#1F1E1B] bg-white p-8 sm:p-14 space-y-6 shadow-[8px_8px_0px_#1F1E1B] rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#E11D48] uppercase tracking-[0.3em] font-black border-b-2 border-[#1F1E1B] pb-3">
            <span>QUENTIN BLAKE ATELIER // GILLOTT 303 STEEL DIP-PEN NIB</span>
            <span className="text-[#3B82F6]">WINSOR &amp; NEWTON WATERCOLOR INK</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black italic tracking-tight text-[#1F1E1B] leading-none">
            Scratchy Nibs &amp;<br /><span className="text-[#E11D48] not-italic font-normal">Ink Splatters</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Dancing steel dip pens scratching joyfully across Arches watercolor paper, intentional ink splatters flying from frantic nib flicks, loose translucent watercolor washes, and boundless storybook whimsy.
          </p>
        </header>

        {/* Expressive Illustrated Vignettes */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              vignette: "THE BFG'S DREAM JARS",
              palette: "Cobalt Blue & Luminous Gold",
              desc: "Gleeful giant figures drawn with spindly flying limbs, long crooked boots, and luminous jars catching dreams in the night.",
            },
            {
              vignette: "MATILDA IN THE ARMCHAIR",
              palette: "Rose Madder & Warm Sienna",
              desc: "A tiny girl engulfed in an enormous leather armchair, surrounded by towering stacks of Dickens and Hemingway novels.",
            },
            {
              vignette: "THE TWITS' BEARD GARDEN",
              palette: "Olive Green & Burnt Umber",
              desc: "Spaghetti and moldy cheese clinging to chaotic scratchy black beard bristles drawn with frantic cross-hatching marks.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-[#1F1E1B] space-y-2 shadow-[4px_4px_0px_#1F1E1B] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <span className="text-[10px] font-mono text-[#3B82F6] uppercase tracking-wider block font-bold">
                {item.palette}
              </span>
              <h3 className="text-base font-bold uppercase text-[#1F1E1B]">{item.vignette}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#1F1E1B] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE BEAUTY OF IMPERFECTION // SPONTANEOUS GESTURAL LINEWORK</span>
          <span>DRAWN WITH WATER-RESISTANT HIGGINS BLACK INK</span>
        </footer>
      </div>
    </div>
  );
};
