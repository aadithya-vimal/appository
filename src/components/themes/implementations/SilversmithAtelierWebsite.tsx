"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hammer, Sparkles, Compass, Shield } from "lucide-react";

export const SilversmithAtelierWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0F131A] text-[#E2E8F0] font-serif selection:bg-[#94A3B8] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E2E8F0] text-[#0F131A] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // GEORG-JENSEN-STERLING
        </a>
      )}

      {/* Planished sterling silver hammer marks */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-slate-400/50 bg-[#161D27] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-sans text-slate-300 uppercase tracking-[0.3em] font-bold border-b border-slate-700 pb-3">
            <span>COPENHAGEN SILVERSMITH GUILD // .925 STERLING SILVER ALLOY</span>
            <span className="text-white">HAND-PLANISHED MOONLIGHT HAMMER MARKS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Sterling Silver &amp;<br /><span className="text-slate-300 not-italic font-normal">Planished Luster</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Ten thousand precision planishing hammer strikes leaving faceted dimples that catch the light like moonlight on ripples of water, oxidized shadow relief, and hallmark stamps of provenance.
          </p>
        </header>

        {/* Silversmithing Arts */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              process: "HAND-PLANISHING FACETS",
              tool: "Polished Steel Planishing Hammer",
              desc: "Smoothing raw raised bowls over curved iron stakes, imparting a rhythmic honeycomb of light-scattering micro-facets.",
            },
            {
              process: "TORCH ANNEALING",
              tool: "Dull Red Heat at 650°C",
              desc: "Relaxing internal crystalline metal stress in gas torches to restore ductility before continuing complex hollowware raising.",
            },
            {
              process: "LIVER OF SULFUR PATINA",
              tool: "Potassium Polysulfide Wash",
              desc: "Selectively chemical oxidizing deep engraved floral crevices into velvety charcoal to throw high-polished silver reliefs into bold contrast.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#161D27] border border-slate-600/50 space-y-2 hover:border-slate-300 transition-colors"
            >
              <span className="text-[10px] font-sans text-slate-300 uppercase tracking-wider block font-bold">
                {item.tool}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.process}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs font-sans text-slate-400 uppercase tracking-widest font-bold">
          <span>HALLMARKED WITH DANISH THREE TOWERS &amp; STERLING STAMP</span>
          <span>SILVER IS THE MIRROR OF MOONLIGHT // HENNING KOPPEL</span>
        </footer>
      </div>
    </div>
  );
};
