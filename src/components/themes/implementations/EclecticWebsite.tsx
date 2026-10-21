"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, BookOpen, Globe } from "lucide-react";

export const EclecticWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0D2419] text-[#EDE7DC] font-serif selection:bg-[#C85A32] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#C85A32] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#D4AF37] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // ECLECTIC-SALON
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#D4AF37]/40 rounded-3xl bg-[#143324] p-8 sm:p-12 space-y-4 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-[0.3em] font-bold border-b border-[#D4AF37]/20 pb-3">
            <span>CURATED PRIVATE SALON // A CONFLUENCE OF CENTURIES</span>
            <span>TANGIER · PARIS · KYOTO</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white leading-none">
            The Eclectic<br /><span className="text-[#D4AF37]">Collector</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            18th-century French gilt mirrors reflecting Danish rosewood credenzas, woven Berber wool tapestries, and antique astrolabes harmonized into an unrepeatable private sanctum.
          </p>
        </header>

        {/* Global provenance vignettes */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              origin: "MOROCCAN HIGH ATLAS",
              title: "Beni Ourain Tribal Weave",
              desc: "Undyed natural sheep's wool with asymmetric geometric charcoal lozenges woven by Berber craftswomen.",
            },
            {
              origin: "COPENHAGEN · 1954",
              title: "Arne Jacobsen Egg Armchair",
              desc: "Organic fluid fiberglass shell upholstered in cognac bridle leather standing on satin-polished star swivel base.",
            },
            {
              origin: "KYOTO EDO PERIOD",
              title: "Kintsugi Tea Bowl",
              desc: "Black Raku earthenware fractured in 1820 and mended with visible lacquer seams dusted in pure 24-karat gold.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#173828] border border-[#D4AF37]/20 space-y-2 shadow-lg hover:border-[#D4AF37]/60 transition-colors"
            >
              <span className="text-[10px] font-sans text-[#C85A32] uppercase tracking-wider block font-bold">
                {item.origin}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4AF37]/20 pt-4 flex flex-wrap justify-between text-xs font-sans text-[#D4AF37]/60 uppercase tracking-widest">
          <span>NO COHESION WITHOUT CONTRADICTION</span>
          <span>A LIFETIME OF TRAVEL &amp; DISCOVERY</span>
        </footer>
      </div>
    </div>
  );
};
