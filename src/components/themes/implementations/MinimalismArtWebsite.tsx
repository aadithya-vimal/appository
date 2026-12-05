"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Layers, Maximize2 } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MinimalismArtWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EAEAEA] text-[#111111] font-mono selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="minimalism-2" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-6 pt-10 border-b-2 border-black pb-12">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-500 uppercase tracking-[0.4em]">
            <span>DONALD JUDD // SPECIFIC OBJECTS · ARTS YEARBOOK 1965</span>
            <span>JEWISH MUSEUM PRIMARY STRUCTURES 1966</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-black leading-none">
            Specific<br />Objects
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-md leading-relaxed font-mono">
            "Half or more of the best new work in the last few years has been neither painting nor sculpture." Industrial galvanized iron, factory anodized aluminum, and literal space.
          </p>
        </header>

        {/* Minimalist Primary Sculptural Works */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              artist: "DONALD JUDD · 1968",
              work: "Untitled (Stack of Ten Units)",
              desc: "Ten identical galvanized iron boxes with amber Plexiglas tops mounted vertically on a gallery wall with precisely equal negative intervals.",
            },
            {
              artist: "DAN FLAVIN · 1964",
              work: "Monument for V. Tatlin",
              desc: "Commercially purchased fluorescent lamp fixtures bathing the surrounding gallery room corner in cool white atmospheric light.",
            },
            {
              artist: "CARL ANDRE · 1969",
              work: "144 Magnesium Squares",
              desc: "Unfastened square metal plates placed flat on the floor in a 12×12 grid, inviting viewers to walk directly over the sculpture.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white border-2 border-black space-y-2 shadow-[6px_6px_0px_#000000]">
              <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase block">
                {item.artist}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.work}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-mono">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="minimalism-2" footerNote={"WHAT YOU SEE IS WHAT YOU SEE // FRANK STELLA ELIMINATION OF METAPHOR, ILLUSION & EXPRESSION"} />
    </div>
  );
};
