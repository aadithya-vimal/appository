"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Eye, ArrowRight, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MonochromeFashionWebsiteProps {
  isStandalone?: boolean;
}

export const MonochromeFashionWebsite: React.FC<MonochromeFashionWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#000000] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="monochrome-fashion" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b-2 border-black pb-8 space-y-4 text-center">
          <span className="text-xs font-mono tracking-[0.4em] uppercase text-neutral-500 font-bold block">
            PARIS FASHION ARCHIVE · COLLECTION HOMME 2026
          </span>
          <h1 className="text-5xl sm:text-8xl font-black tracking-tighter uppercase text-black">
            L'Obsidienne
          </h1>
          <p className="text-xs sm:text-sm font-mono text-neutral-600 max-w-md mx-auto uppercase tracking-wider leading-relaxed">
            Razor-sharp black wool overcoats, raw white poplin shirts, architectural lapels, and severe optical contrast.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 border-2 border-black space-y-2">
            <span className="text-[10px] font-mono uppercase font-bold text-neutral-500">LOOK 01</span>
            <h3 className="font-black uppercase text-xl text-black">Structured Tailoring</h3>
            <p className="text-xs font-mono text-neutral-600 leading-relaxed">Padded broad shoulders tapering cleanly to high-waisted cigarette trousers.</p>
          </div>
          <div className="p-6 bg-black text-white border-2 border-black space-y-2">
            <span className="text-[10px] font-mono uppercase font-bold text-neutral-400">LOOK 02</span>
            <h3 className="font-black uppercase text-xl text-white">Full Inverted Black</h3>
            <p className="text-xs font-mono text-neutral-400 leading-relaxed">Dense black cashmere trench absorbing background studio lighting completely.</p>
          </div>
          <div className="p-6 border-2 border-black space-y-2">
            <span className="text-[10px] font-mono uppercase font-bold text-neutral-500">LOOK 03</span>
            <h3 className="font-black uppercase text-xl text-black">Raw White Poplin</h3>
            <p className="text-xs font-mono text-neutral-600 leading-relaxed">Crisp 120-two-ply Thomas Mason cotton collar framing the neckline sharply.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="monochrome-fashion" />
    </div>
  );
};
