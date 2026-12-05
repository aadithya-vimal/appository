"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const LuxuryEditorialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F5F2ED] text-[#1C1814] font-serif selection:bg-[#9A7B4F] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="luxury-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="text-center space-y-4 border-b border-[#D4C4A8] pb-8">
          <span className="text-[10px] font-sans uppercase tracking-[0.7em] text-[#9A7B4F]">ÉDITIONS DE LUXE · VOLUME XLVII · MCMXCVII</span>
          <h1 className="text-5xl sm:text-8xl font-thin tracking-tight text-[#1C1814]">Comme il Faut</h1>
          <p className="text-xs font-sans text-[#6B5E4E] italic leading-relaxed max-w-sm mx-auto">
            "The art of luxury editorial is the art of restraint—knowing what must not be shown."
          </p>
        </header>
        <div className={`grid gap-10 ${isMobileView ? 'grid-cols-1' : 'grid-cols-[1fr_2fr]'}`}>
          <div className="space-y-4">
            <div className="w-full aspect-[3/4] bg-[#D4C4A8]" />
            <p className="text-[10px] font-sans uppercase tracking-widest text-[#9A7B4F]">MAISON BÉCHET · ATELIER DETAILS</p>
          </div>
          <div className="space-y-6 pt-4">
            <h2 className="text-2xl font-light tracking-tight">The Architecture<br />of Calm</h2>
            <p className="text-xs font-sans text-[#6B5E4E] leading-relaxed">
              Luxury editorial typography creates breathing space—wide gutters, generous leading, and the courage to leave air where lesser publications place content.
            </p>
            <div className="border-t border-[#D4C4A8] pt-6 space-y-4">
              {["Hand-set letterpress", "48pt leading", "Cream stock, 130gsm", "Sewn binding, silk ribbon"].map(s => (
                <div key={s} className="flex items-center gap-3">
                  <div className="w-px h-6 bg-[#9A7B4F]" />
                  <span className="text-xs font-sans text-[#6B5E4E]">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="luxury-editorial" />
    </div>
  );
};
