"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Bookmark, ArrowRight, Type } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface EditorialUIWebsiteProps {
  isStandalone?: boolean;
}

export const EditorialUIWebsite: React.FC<EditorialUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAF8] text-[#111111] font-serif selection:bg-[#111111] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="editorial-ui" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b-2 border-black pb-8 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-500 uppercase tracking-widest">
            <span>ISSUE NO. 7 · AUTUMN 2026</span>
            <span>THE INTERFACE REVIEW</span>
          </div>
          <h1 className="text-5xl sm:text-8xl font-light tracking-tight text-black">
            Editorial UI Systems
          </h1>
          <p className="text-sm font-sans text-neutral-600 max-w-2xl leading-relaxed">
            Where journalism layout principles—column grids, drop caps, pull quotes, and typographic hierarchy—become the structural grammar of digital interfaces.
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="col-span-1 space-y-4">
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest border-t border-black pt-2 font-bold">PRINCIPLE 01</p>
            <h3 className="text-2xl font-light text-black">Column Logic</h3>
            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
              Strict 12-column modular grids defining content containers, whitespace gutters, and typographic flow channels.
            </p>
          </div>
          <div className="col-span-1 space-y-4">
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest border-t border-black pt-2 font-bold">PRINCIPLE 02</p>
            <h3 className="text-2xl font-light text-black">Typographic Scale</h3>
            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
              Musical modular scale ratios (1.333 Perfect Fourth) governing every header, body, and caption size relationship.
            </p>
          </div>
          <div className="col-span-1 space-y-4">
            <p className="text-xs font-mono text-neutral-400 uppercase tracking-widest border-t border-black pt-2 font-bold">PRINCIPLE 03</p>
            <h3 className="text-2xl font-light text-black">White Space Breath</h3>
            <p className="text-xs font-sans text-neutral-600 leading-relaxed">
              Deliberate negative space acting as structural silence, giving text and visual elements room to resonate.
            </p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="editorial-ui" />
    </div>
  );
};
