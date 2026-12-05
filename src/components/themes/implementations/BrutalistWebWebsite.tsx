"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BrutalistWebWebsiteProps {
  isStandalone?: boolean;
}

export const BrutalistWebWebsite: React.FC<BrutalistWebWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-mono selection:bg-[#0000FF] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="digital-brutalism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-4xl mx-auto space-y-6">
        <header className="border-4 border-black p-6 space-y-3 bg-[#FFFC00]">
          <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5 inline-block">
            UNCOMPROMISING WEB BRUTALISM
          </span>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight">
            NO JAVASCRIPT BLOAT. NO TRACKERS.
          </h1>
          <p className="text-xs sm:text-sm font-bold uppercase leading-relaxed">
            RAW HYPERTEXT PRESERVING ACCESSIBILITY, MINIMAL LATENCY, EXPOSED MARKUP SKELETONS, AND UNAPOLOGETIC HIGH CONTRAST.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          <div className="border-4 border-black p-5 space-y-2">
            <h3 className="text-xl font-black uppercase">Exposed Structural Grids</h3>
            <p className="text-xs leading-relaxed font-bold">Visible table borders, rigid horizontal rules, and zero artificial curves.</p>
          </div>
          <div className="border-4 border-black p-5 space-y-2 bg-black text-white">
            <h3 className="text-xl font-black uppercase text-[#00FF00]">High Tension Blue Links</h3>
            <p className="text-xs leading-relaxed">Pure unvisited blue <a href="#" className="underline text-[#00FFFF]">#0000FF</a> hyperlinks asserting hypertext primacy.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="digital-brutalism" />
    </div>
  );
};
