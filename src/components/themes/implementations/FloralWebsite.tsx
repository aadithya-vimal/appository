"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flower2, Sparkles, Heart, Sun } from "lucide-react";

export const FloralWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5F2] text-[#3D292B] font-serif selection:bg-[#E898A5] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D47A88] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#3D292B] transition-all shadow-md"
        >
          ← APPOSITORY // ATELIER-FLORAL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#E8D7D3] rounded-3xl bg-white/80 p-8 sm:p-14 space-y-6 text-center shadow-sm backdrop-blur-sm">
          <div className="flex justify-center items-center gap-2 text-xs font-sans text-[#A86470] uppercase tracking-[0.3em]">
            <Flower2 className="w-4 h-4 text-[#D47A88]" />
            <span>MAISON DES FLEURS // HAUTE BOTANICAL FLORISTRY</span>
            <Flower2 className="w-4 h-4 text-[#D47A88]" />
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-[#3D292B] leading-none">
            Petals &amp; Stems
          </h1>

          <p className="text-xs sm:text-sm text-[#735558] max-w-md mx-auto leading-relaxed font-sans font-light">
            Heirloom garden roses, ruffled ranunculus, silvery eucalyptus leaves, delicate sweet pea blossoms, and bespoke seasonal arrangements hand-tied with raw silk ribbons.
          </p>
        </header>

        {/* Seasonal Blooms */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              bloom: "GARDEN PEONY // SARAH BERNHARDT",
              scent: "Subtle Rose & Powdery Honey",
              desc: "Voluminous double-layered pink petals unfurling in early summer, radiating classic French romance.",
            },
            {
              bloom: "BUTTERFLY RANUNCULUS",
              scent: "Fresh Green Floral Crisp",
              desc: "Glossy paper-thin petals with natural shimmer catching the morning light in whimsical woodland bouquets.",
            },
            {
              bloom: "PROVENCE SWEET PEA",
              scent: "Intense Orange Blossom & Honey",
              desc: "Delicate climbing tendrils bearing fluttery ruffled blossoms in shades of lilac, blush, and cream.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#E8D7D3] space-y-2 shadow-sm hover:border-[#D47A88] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#A86470] uppercase tracking-wider block font-bold">
                {item.bloom}
              </span>
              <h3 className="text-lg font-light italic text-[#3D292B]">{item.scent}</h3>
              <p className="text-xs text-[#735558] leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E8D7D3] pt-6 flex flex-wrap justify-between text-xs font-sans text-[#A86470] uppercase tracking-widest">
          <span>FRESH MORNING MARKET HARVEST</span>
          <span>WRAPPED IN LINEN &amp; WATERPROOF WAXED KRAFT</span>
        </footer>
      </div>
    </div>
  );
};
