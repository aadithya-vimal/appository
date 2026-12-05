"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MinimalArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#0A0A0A] font-sans selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="minimal-architecture" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-3xl mx-auto space-y-20">
        <header className="space-y-6 pt-10">
          <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400 uppercase tracking-[0.5em]">
            <span>JOHN PAWSON MONOGRAPH // NOVY DVUR MONASTERY</span>
            <span>SHADOW &amp; CLERESTORY</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-black leading-none">
            Light as<br />Material
          </h1>

          <p className="text-xs sm:text-sm text-neutral-500 max-w-md leading-relaxed font-light font-mono">
            Zero baseboards, concealed pivot hinges, shadow gaps where ceiling meets wall, continuous white terrazzo floors, and razor-sharp sunlight beams moving across silence.
          </p>
        </header>

        {/* Minimal Tectonic Details */}
        <div className={`grid gap-12 border-t border-neutral-200 pt-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              detail: "01 // THE SHADOW GAP",
              title: "10mm Recessed Reglet",
              desc: "Eliminating baseboards and door casings by recessing an anodized aluminum channel between sheetrock and finished floor.",
            },
            {
              detail: "02 // CLERESTORY APERTURE",
              title: "Hidden Light Well",
              desc: "Unseen ceiling incisions washing sheer vertical walls in pure natural sunlight without visible glass frames or hardware.",
            },
            {
              detail: "03 // MONOLITHIC MASS",
              title: "Seamless Terrazzo Plane",
              desc: "Single pour white marble aggregate ground flush across interior thresholds, connecting exterior terrace to sanctuary.",
            },
          ].map((item) => (
            <div key={item.detail} className="space-y-3">
              <span className="text-[10px] font-mono text-neutral-400 block font-bold">{item.detail}</span>
              <h3 className="text-base font-light uppercase tracking-wider text-black">{item.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="minimal-architecture" footerNote={"ALBERTO CAMPO BAEZA // MORE WITH LESS ARCHITECTURE IS BUILT IDEA"} />
    </div>
  );
};
