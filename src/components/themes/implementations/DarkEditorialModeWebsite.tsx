"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Sparkles, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DarkEditorialModeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#09090B] text-[#FFFFFF] font-mono selection:bg-[#FF5500] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="dark-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-white bg-[#121216] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#FF5500]">
          <div className="flex justify-between items-center text-xs text-[#FF5500] uppercase tracking-[0.3em] font-black border-b-2 border-white pb-3">
            <span>BERLIN CONTEMPORARY CULTURE // ISSUE #44 MANUAL FOR FREEDOM</span>
            <span>DIRECT FLASH 1/250 SEC</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Direct Flash &amp;<br /><span className="text-[#FF5500]">Raw Concrete</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-medium">
            Overexposed ring-flash lighting exposing brutalist nightclub hallways, raw distressed denim, heavy utility tactical vests, and the relentless visual cadence of Berlin counter-culture.
          </p>
        </header>

        {/* Dark Editorial Spread Spreads */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              editorial: "EDITORIAL 01 // KRAFTWERK",
              title: "Industrial Monolithic Nylon",
              desc: "Heavy 1000D Cordura technical bags and welded rubber workboots shot against the damp bunker walls of Tresor.",
            },
            {
              editorial: "EDITORIAL 02 // NEUKÖLLN",
              title: "Bleached Denim & Barbed Wire",
              desc: "Hand-distressed raw Japanese selvedge denim treated with hydrogen peroxide baths and stitched with Kevlar thread.",
            },
            {
              editorial: "EDITORIAL 03 // TEMPELHOF",
              title: "Aviation Runway Silhouette",
              desc: "Sweeping black wool overcoats billowing in late November tarmac crosswinds under towering sodium floodlights.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#121216] border-2 border-white space-y-2 hover:border-[#FF5500] transition-colors"
            >
              <span className="text-[10px] text-[#FF5500] font-black uppercase block">
                {item.editorial}
              </span>
              <h3 className="text-base font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="dark-editorial" footerNote={"032C WORKSHOP & RESEARCH ARCHIVE // KREUZBERG BERLIN WE BELIEVE IN THE RADICAL AUTONOMY OF THE INDIVIDUAL"} />
    </div>
  );
};
