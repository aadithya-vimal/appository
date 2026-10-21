"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Wine, Sparkles, Utensils, Star } from "lucide-react";

interface FineDiningWebsiteProps {
  isStandalone?: boolean;
}

export const FineDiningWebsite: React.FC<FineDiningWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0D0C0E] text-[#F3EFE6] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black/90 text-[#D4AF37] font-serif text-xs uppercase tracking-widest hover:bg-black transition-all shadow-md border border-[#D4AF37]/40"
        >
          ← APPOSITORY // DÉGUSTATION
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-10">
        <header className="border-b border-[#2B2B30] pb-8 space-y-3 text-center">
          <div className="flex justify-center gap-1 text-[#D4AF37] mb-2">
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
            <Star className="w-4 h-4 fill-current" />
          </div>
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#D4AF37] block">
            GUIDE MICHELIN · MENUS DÉGUSTATION D'AUTOMNE
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-white">
            L'Astrance Paris
          </h1>
          <p className="text-xs sm:text-sm font-sans text-neutral-400 max-w-md mx-auto uppercase tracking-widest">
            Ten-Course Tasting Sequence by Chef Pascal Barbot
          </p>
        </header>

        <div className="space-y-6 text-sm">
          <div className="p-5 bg-[#141418] border border-[#222228] space-y-1">
            <div className="flex justify-between items-baseline text-white font-medium">
              <span>I. MILLE-FEUILLE DE CHAMPIGNONS</span>
              <span className="text-[#D4AF37] font-sans text-xs">CHAMPAGNE KRUG 2008</span>
            </div>
            <p className="text-xs text-neutral-400 font-sans">Thin layers of raw button mushrooms with marinated foie gras and verjus hazelnut emulsion.</p>
          </div>
          <div className="p-5 bg-[#141418] border border-[#222228] space-y-1">
            <div className="flex justify-between items-baseline text-white font-medium">
              <span>II. TURBOT DE BRETAGNE</span>
              <span className="text-[#D4AF37] font-sans text-xs">BATARD-MONTRACHET 2017</span>
            </div>
            <p className="text-xs text-neutral-400 font-sans">Steamed over cedar needles with kombu butter sauce and sea fennel succulence.</p>
          </div>
          <div className="p-5 bg-[#141418] border border-[#222228] space-y-1">
            <div className="flex justify-between items-baseline text-white font-medium">
              <span>III. PIGEON DU MAINE RÔTI</span>
              <span className="text-[#D4AF37] font-sans text-xs">DOMAINE DE LA ROMANÉE-CONTI 2015</span>
            </div>
            <p className="text-xs text-neutral-400 font-sans">Roasted squab breast with juniper jus, caramelized quince, and charred winter leeks.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
