"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Scissors, Layers, Bookmark } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CollageWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EFE9DC] text-[#1E1B18] font-serif selection:bg-[#C83232] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="collage" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Layered collage paper cards */}
        <header className="border-3 border-black bg-white p-8 sm:p-12 space-y-4 shadow-[8px_8px_0px_#C83232] relative rotate-[0.5deg]">
          {/* Faux Scotch tape swatch */}
          <div className="absolute -top-3 left-1/3 w-28 h-6 bg-[#FFFFEE]/80 border border-neutral-300 shadow-sm rotate-[-4deg] pointer-events-none" />

          <div className="flex justify-between items-center text-xs font-mono text-[#C83232] uppercase tracking-[0.3em] font-black border-b border-black pb-3">
            <span>DADAIST MERZBAU EPHEMERA // HANNAH HÖCH ARCHIVE</span>
            <span>BERLIN · 1920</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter text-black leading-none">
            Cut &amp; Assemble
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-bold">
            Photomontage scissors, torn illustrated newsprint headlines, industrial machine gears spliced onto human silhouettes, and textured found paper ephemera.
          </p>
        </header>

        {/* Collage Ephemera Artifacts */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              fragment: "NEWS BULLETIN #84",
              title: "Spliced Typographic Fragment",
              desc: "Gothic Fraktur lead type pasted alongside modern Egyptian slab-serif advertisements.",
            },
            {
              fragment: "MACHINE EYE STUDY",
              title: "Biomechanical Photomontage",
              desc: "A watchmaker's escapement wheel glued directly over the eye socket of a Weimar portrait.",
            },
            {
              fragment: "TICKET STUB // 1919",
              title: "Found Tramway Ephemera",
              desc: "Yellowed transit transfer receipts with red rubber-stamped verification stamps.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className={`p-6 bg-white border-2 border-black space-y-2 shadow-[6px_6px_0px_#1E1B18] ${
                i === 0 ? "rotate-[-1.5deg]" : i === 1 ? "rotate-[2deg]" : "rotate-[-1deg]"
              }`}
            >
              <span className="text-[10px] font-mono text-[#C83232] font-black uppercase block">
                {card.fragment}
              </span>
              <h3 className="text-lg font-black uppercase text-black">{card.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="collage" footerNote={"MATERIAL: CUT PAPER, INK & CELLULOSE PASTE DADA DOES NOT MEAN ANYTHING"} />
    </div>
  );
};
