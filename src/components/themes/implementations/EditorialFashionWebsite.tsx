"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, ArrowRight, Eye, Camera } from "lucide-react";

interface EditorialFashionWebsiteProps {
  isStandalone?: boolean;
}

export const EditorialFashionWebsite: React.FC<EditorialFashionWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FFFFFF] font-serif selection:bg-[#FFFFFF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-sans font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all shadow-md"
        >
          ← APPOSITORY // MILAN-RUNWAY
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b border-white/20 pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.5em] uppercase text-neutral-400 block">
            SETTIMANA DELLA MODA MILANO · HAUTE COUTURE MONOGRAPH
          </span>
          <h1 className="text-5xl sm:text-8xl font-light tracking-tight text-white uppercase italic">
            Silhouette No. 04
          </h1>
          <p className="text-xs sm:text-sm font-sans text-neutral-400 max-w-md mx-auto uppercase tracking-widest leading-relaxed">
            Stark black and white contrasts, sculptural architectural draping, and dramatic negative space.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-neutral-950 border border-white/10 space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-neutral-400">LOOK 01</span>
            <h3 className="font-serif text-xl text-white">Sculpted Wool Gabardine</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Razor-cut architectural lapels defining severe neoclassical proportions.</p>
          </div>
          <div className="p-6 bg-neutral-950 border border-white/10 space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-neutral-400">LOOK 02</span>
            <h3 className="font-serif text-xl text-white">Double-Georgette Silk</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Weightless fluid sheer overlays floating against opaque structured tailoring.</p>
          </div>
          <div className="p-6 bg-neutral-950 border border-white/10 space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-neutral-400">LOOK 03</span>
            <h3 className="font-serif text-xl text-white">Palladium Hardware</h3>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed">Mirror-polished industrial clasps puncturing matte monochrome wools.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
