"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Compass, Square } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const PureWhiteMinimalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-mono selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="pure-white" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-20">
        <header className="border-b border-neutral-200 pb-12 space-y-6 pt-10">
          <div className="flex justify-between items-center text-xs text-neutral-400 uppercase tracking-[0.4em]">
            <span>RICHARD MEIER ARCHITECTURE // ENAMELED ALUMINUM PANELS</span>
            <span>100% LIGHT REFLECTANCE</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light uppercase tracking-tighter text-black leading-none">
            Pure White
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed font-sans font-light">
            White is the most wonderful color because within it you can see all the colors of the rainbow. The whiteness of white is never just white; it is almost always transformed by light and that which is changing.
          </p>
        </header>

        {/* High-Key Architectural Axioms */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              axiom: "AXIOM 01 // DAYLIGHT",
              title: "Clerestory Skylights",
              desc: "Unobstructed natural solar illumination bathing immaculate enameled walls without creating dark shadow voids.",
            },
            {
              axiom: "AXIOM 02 // MODULAR GRID",
              title: "Meter-Square Porcelain Panels",
              desc: "Crisp 8mm shadow reveals separating snow-white porcelain facade units across crisp geometric elevations.",
            },
            {
              axiom: "AXIOM 03 // CLARITY",
              title: "The Canvas of Perception",
              desc: "Stripping away color pigment forces human awareness onto proportion, volume, tactile texture, and the movement of time.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 border border-neutral-200 space-y-2 bg-white">
              <span className="text-[10px] text-neutral-400 font-bold uppercase block">{item.axiom}</span>
              <h3 className="text-base font-bold uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="pure-white" footerNote={"THE GETTY CENTER LOS ANGELES // TRAVERTINE & WHITE STEEL SOLAR LUX: 10,000 LUMENS"} />
    </div>
  );
};
