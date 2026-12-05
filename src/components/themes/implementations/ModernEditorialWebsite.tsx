"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Bookmark, ArrowRight, Share2 } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernEditorialWebsiteProps {
  isStandalone?: boolean;
}

export const ModernEditorialWebsite: React.FC<ModernEditorialWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF8F5] text-[#1A1816] font-serif selection:bg-[#1A1816] selection:text-[#FAF8F5] overflow-x-clip text-left">
      <ThemeNavbar slug="modern-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#D8D2C5] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#736B5E] block font-bold">
            THE ARCHITECTURAL DISPATCH · QUARTERLY ISSUE 18
          </span>
          <h1 className="text-4xl sm:text-7xl font-normal tracking-tight text-[#141210]">
            The Modern Monograph
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#5A5348] max-w-md mx-auto leading-relaxed">
            Contemporary architectural criticism exploring negative space, material authenticity, and tectonic honesty in civic structures.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white border border-[#D8D2C5] space-y-2 shadow-xs">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#736B5E] font-bold">ESSAY I</span>
            <h3 className="font-serif text-xl text-[#141210]">Tectonic Gravity</h3>
            <p className="text-xs font-sans text-[#5A5348] leading-relaxed">How cantilevers and post-tensioned spans challenge our bodily intuition of weight.</p>
          </div>
          <div className="p-6 bg-white border border-[#D8D2C5] space-y-2 shadow-xs">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#736B5E] font-bold">ESSAY II</span>
            <h3 className="font-serif text-xl text-[#141210]">Apertures of Light</h3>
            <p className="text-xs font-sans text-[#5A5348] leading-relaxed">Deep-set clerestory windows channeling Scandinavian winter sun onto polished stone.</p>
          </div>
          <div className="p-6 bg-white border border-[#D8D2C5] space-y-2 shadow-xs">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#736B5E] font-bold">ESSAY III</span>
            <h3 className="font-serif text-xl text-[#141210]">Monastic Stillness</h3>
            <p className="text-xs font-sans text-[#5A5348] leading-relaxed">Eliminating ornamental noise to allow the human voice to resonate with clarity.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-editorial" />
    </div>
  );
};
