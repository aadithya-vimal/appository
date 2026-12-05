"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Grid, Box, Layers, Maximize2 } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const GridArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-mono selection:bg-[#00BCD4] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="grid-architecture" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Strict Cartesian graph paper grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000010_1px,transparent_1px),linear-gradient(to_bottom,#00000010_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-white p-8 sm:p-14 space-y-4 shadow-[8px_8px_0px_#00BCD4]">
          <div className="flex justify-between items-center text-xs text-[#00BCD4] uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>SUPERSTUDIO CONTINUOUS MONUMENT // CARTESIAN ORDER</span>
            <span>GRID INTERVAL: 1,200MM × 1,200MM</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-black leading-none">
            The Continuous<br /><span className="text-[#00BCD4]">Grid</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed">
            Superstudio's total architectural urbanization: an isotropic, continuous square grid wrapping across mountains, rivers, and cities, homogenizing space into pure coordinates.
          </p>
        </header>

        {/* Coordinate Cells */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              coord: "[ X: 00 · Y: 01 · Z: 00 ]",
              title: "Isotropic Column Matrix",
              desc: "Every structural column placed at identical 1,200mm intervals, subordinating interior program to mathematical discipline.",
            },
            {
              coord: "[ X: 01 · Y: 01 · Z: 00 ]",
              title: "White Ceramic Tile Skin",
              desc: "150mm glazed white ceramic squares outlined with razor-sharp black grout seams covering every horizontal and vertical surface.",
            },
            {
              coord: "[ X: 02 · Y: 01 · Z: 00 ]",
              title: "Cartesian Spatial Truth",
              desc: "The absolute elimination of regional hierarchy, decorative ornament, and organic irregularity in favor of infinite coordinates.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-black space-y-2 shadow-[4px_4px_0px_#000000] hover:shadow-[6px_6px_0px_#00BCD4] transition-shadow"
            >
              <span className="text-[10px] text-[#00BCD4] font-black uppercase block">
                {item.coord}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="grid-architecture" footerNote={"O.M. UNGERS // ARCHITECTURE AS THEME THE UNIVERSAL ORDER OF ORTHOGONAL SPACE"} />
    </div>
  );
};
