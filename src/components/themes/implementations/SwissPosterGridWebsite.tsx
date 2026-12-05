"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Sliders } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SwissPosterGridWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#E11D48] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="poster" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Strict Swiss grid structure */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-black p-8 sm:p-14 space-y-6 bg-white shadow-[12px_12px_0px_#E11D48]">
          <div className="flex justify-between items-center text-xs font-mono uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>KUNSTGEWERBEMUSEUM ZÜRICH // JOSEF MÜLLER-BROCKMANN · 1960</span>
            <span className="text-[#E11D48]">ASYLUM GRID RATIO 1:1.618</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-black leading-none">
            Musica Viva &amp;<br /><span className="text-[#E11D48]">Akzidenz Grid</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-800 max-w-xl leading-relaxed font-medium">
            Mathematical rhythm, visual harmony achieved through strict modular grid columns, asymmetric typography, absolute elimination of arbitrary ornament, and objective communication.
          </p>
        </header>

        {/* 3 Grid Exhibition Modules */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              poster: "DER FILM // 1960",
              designer: "Josef Müller-Brockmann",
              desc: "Pure typographic hierarchy organized diagonally across a 32-unit mathematical grid, communicating movement and light.",
            },
            {
              poster: "GISÈLLE BALLET // 1959",
              designer: "Armin Hofmann · Basel",
              desc: "A soft, blurry black-and-white photograph of a spinning ballerina's skirt juxtaposed with razor-sharp upright typography.",
            },
            {
              poster: "ZÜRICH TONHALLE // 1958",
              designer: "Concert Series Poster",
              desc: "Concentric circular arcs radiating rhythmically from a focal point, translating Stravinsky's musical meter directly into visual form.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-black space-y-2 hover:bg-neutral-50 transition-colors"
            >
              <span className="text-[10px] font-mono text-[#E11D48] font-bold uppercase block">
                {item.designer}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.poster}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="poster" footerNote={"THE GRID IS A SYSTEM OF ORDER // DIE RASTERORDNUNG SIZE: WELTFORMAT 90.5 × 128 CM STANDARD"} />
    </div>
  );
};
