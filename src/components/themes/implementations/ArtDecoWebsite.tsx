"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Crown, Sparkles, Compass, Shield } from "lucide-react";

export const ArtDecoWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0D0D11] text-[#F8F5EE] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#D4AF37] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.6)] border border-black"
        >
          ← APPOSITORY // ART-DECO-1925
        </a>
      )}

      {/* Sunburst fan geometry */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#D4AF37] bg-[#16161D] p-8 sm:p-14 space-y-6 text-center shadow-[0_0_40px_rgba(212,175,55,0.15)] relative">
          <div className="flex justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-[0.4em] font-bold border-b border-[#D4AF37]/30 pb-4">
            <span>EXPOSITION INTERNATIONALE DES ARTS DÉCORATIFS // PARIS 1925</span>
            <span>THE ROARING TWENTIES</span>
          </div>

          <div className="w-16 h-16 mx-auto border border-[#D4AF37] rotate-45 flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <Crown className="w-8 h-8 text-[#D4AF37] -rotate-45" />
          </div>

          <h1 className="text-5xl sm:text-9xl font-light uppercase tracking-[0.15em] text-white leading-none">
            Ziggurat &amp;<br /><span className="text-[#D4AF37] font-normal">Sunburst</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-md mx-auto leading-relaxed font-sans font-light">
            Terraced skyscraper crown setbacks, polished Nirosta stainless steel sunburst arches, Macassar ebony veneered liquor cabinets, and jazz age geometric glamour.
          </p>
        </header>

        {/* Art Deco Monuments */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              structure: "CHRYSLER TOWER SPIRE",
              architect: "William Van Alen · 1930",
              desc: "Seven radiating terraced sunburst arches clad in gleaming Enduro KA-2 stainless steel terminating in a 185-foot spire.",
            },
            {
              structure: "RADIO CITY MUSIC HALL",
              architect: "Donald Deskey · 1932",
              desc: "Monumental circular grand foyer chandelier and stepped proscenium arch simulating an eternal dawn sunrise.",
            },
            {
              structure: "OCEAN LINER NORMANDIE",
              architect: "Roger-Henri Expert · 1935",
              desc: "Grand dining salon illuminated by twelve monumental Lalique molded glass light towers reflecting across hammered bronze walls.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#181820] border border-[#D4AF37]/40 space-y-2 shadow-lg hover:border-[#D4AF37] transition-colors text-center"
            >
              <span className="text-[10px] font-sans text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.architect}
              </span>
              <h3 className="text-lg font-normal uppercase text-white tracking-widest">{item.structure}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light pt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4AF37]/40 pt-6 flex flex-wrap justify-between text-xs font-sans text-[#D4AF37]/70 uppercase tracking-widest font-bold">
          <span>THE TRIUMPH OF MACHINE-AGE STREAMLINING</span>
          <span>SPEED, LUXURY &amp; MONUMENTALITY</span>
        </footer>
      </div>
    </div>
  );
};
