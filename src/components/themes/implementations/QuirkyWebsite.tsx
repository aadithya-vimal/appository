"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Bookmark, Sparkles, Feather } from "lucide-react";

export const QuirkyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF3DD] text-[#143D59] font-serif selection:bg-[#F4B41A] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#143D59] text-[#FAF3DD] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#F4B41A] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // QUIRKY-CURIO
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#143D59] bg-[#F4B41A] p-8 sm:p-12 space-y-4 shadow-[8px_8px_0px_#143D59]">
          <div className="flex justify-between items-center text-xs font-mono text-[#143D59] uppercase tracking-[0.3em] font-bold border-b border-[#143D59]/30 pb-3">
            <span>SOCIETY FOR ECCENTRIC CURATORS // CATALOG NO. 42-B</span>
            <span>ESTABLISHED 1984</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-[#143D59]">
            A Very Particular Cabinet of Curiosities
          </h1>

          <p className="text-xs sm:text-sm text-[#143D59] max-w-xl leading-relaxed font-sans font-medium">
            Symmetrical pastel taxidermy dioramas, deadpan dry footnotes, antique mechanical pencil sharpeners sorted strictly by weight in grams, and curated oddities.
          </p>
        </header>

        {/* Curated Eccentric Collections */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "OBJECT #01 // 1968",
              title: "Bakelite Pencil Sharpener",
              desc: "Discovered in an abandoned post office in Zurich. Hand-cranked mechanism produces precisely 1.2mm graphite tips.",
            },
            {
              item: "OBJECT #02 // 1974",
              title: "Luggage Tag: Hotel Miramar",
              desc: "Heavy cardstock with brass grommet. Written in blue fountain pen ink: 'Please deliver strictly before breakfast.'",
            },
            {
              item: "OBJECT #03 // 1981",
              title: "Brass Skeleton Key No. 7",
              desc: "Unlocks a padlock belonging to an unknown sea captain who sailed between Lisbon and Valparaíso.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-[#143D59] space-y-2 shadow-[5px_5px_0px_#E38B88]"
            >
              <span className="text-[10px] font-mono text-[#E38B88] font-black uppercase block">
                {card.item}
              </span>
              <h3 className="text-xl font-bold text-[#143D59]">{card.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#143D59] pt-4 flex flex-wrap justify-between text-xs font-mono text-[#143D59] uppercase tracking-widest font-bold">
          <span>CATALOGUED ACCORDING TO THE DEWEY DECIMAL ADAPTATION</span>
          <span>DO NOT TOUCH THE SPECIMENS WITHOUT LINEN GLOVES</span>
        </footer>
      </div>
    </div>
  );
};
