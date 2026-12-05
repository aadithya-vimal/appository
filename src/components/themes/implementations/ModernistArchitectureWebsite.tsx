"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Box, Layers, Maximize2 } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ModernistArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F4F4] text-[#111111] font-sans selection:bg-[#1B365D] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="modernist-architecture" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-black bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#1B365D] uppercase tracking-[0.3em] font-black border-b border-black pb-3">
            <span>LE CORBUSIER // LES CINQ POINTS DE L'ARCHITECTURE MODERNE</span>
            <span>VILLA SAVOYE · 1929</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter text-black leading-none">
            Five Points of<br /><span className="text-[#1B365D]">Modernism</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-mono">
            Pilotis reinforced concrete stilts elevating the volume above the ground, free plan independent of load-bearing walls, continuous ribbon strip windows, and functional roof gardens.
          </p>
        </header>

        {/* Le Corbusier's Five Points */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              point: "POINT 01 // PILOTIS",
              title: "Elevated Reinforced Pillars",
              desc: "Slender reinforced concrete columns hoisting the primary living mass into the air, allowing the landscape garden to flow uninterrupted underneath.",
            },
            {
              point: "POINT 02 // FREE PLAN",
              title: "Non-Bearing Partitions",
              desc: "Decoupling structural load-bearing requirements from interior walls, allowing free architectural spatial composition and flexible partitions.",
            },
            {
              point: "POINT 03 // RIBBON WINDOW",
              title: "Horizontal Fenestration",
              desc: "Continuous uninterrupted panoramic ribbon glass apertures admitting uniform, shadow-free daylight across the entire breadth of living rooms.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-neutral-300 space-y-2 hover:border-black transition-colors"
            >
              <span className="text-[10px] font-mono text-[#1B365D] font-bold uppercase block">
                {item.point}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modernist-architecture" footerNote={"THE HOUSE AS A MACHINE FOR LIVING IN MODULOR PROPORTIONAL SCALE // 1.83 METERS HUMAN STANDARD"} />
    </div>
  );
};
