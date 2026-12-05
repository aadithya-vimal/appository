"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hammer, Flame, Shield, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const WroughtIronBlacksmithWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#12100E] text-[#EDE4DA] font-serif selection:bg-[#EA580C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="iron" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Coal forge glowing iron texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#2E2824] bg-[#1C1713] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#EA580C] uppercase tracking-[0.3em] font-bold border-b border-[#2E2824] pb-3">
            <span>SAMUEL YELLIN ATELIER // HAND-FORGED ARCHITECTURAL WROUGHT IRON</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Flame className="w-4 h-4" />
              COAL FORGE COKE FIRE: 1,300°C
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Anvil Horn &amp;<br /><span className="text-[#EA580C]">Hammer Scale</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Heating low-carbon fibrous wrought iron to glowing cherry red, hot-twisting square bar stock over the anvil horn with cross-peen hammers, and finishing with hot linseed beeswax blackening.
          </p>
        </header>

        {/* Traditional Blacksmithing Arts */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              craft: "HOT-TWISTED BALUSTERS",
              forge: "Full-Heat Hand Torsion",
              desc: "Clamping incandescent iron bars in heavy leg vises and twisting with two-handled tap wrenches to form helical rope rhythms.",
            },
            {
              craft: "FIRE-WELDED SCROLLWORK",
              forge: "Borax Flux Forge Weld",
              desc: "Joining two red-hot iron scarf joints together seamlessly on the anvil face with decisive rapid hammer blow choreography.",
            },
            {
              craft: "REPOCUSSÉ ACANTHUS LEAF",
              forge: "Chiseled from Solid Iron Bar",
              desc: "Spreading iron blooms outward with curved fuller tools into delicate organic botanical leaves decorating grand cathedral gates.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#181310] border border-[#2E2824] space-y-2 hover:border-[#EA580C] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#EA580C] uppercase tracking-wider block font-bold">
                {item.forge}
              </span>
              <h3 className="text-base font-normal italic text-white">{item.craft}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="iron" footerNote={"ARCHITECTURAL ORNAMENTAL IRONWORK ARCHIVE // PHILADELPHIA IRON IS THE MASTER METAL // IT SHAPES ALL OTHERS"} />
    </div>
  );
};
