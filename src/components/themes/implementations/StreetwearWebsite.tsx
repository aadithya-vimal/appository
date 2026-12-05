"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tag, Sparkles, Clock, Flame, ShoppingBag } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface StreetwearWebsiteProps {
  isStandalone?: boolean;
}

export const StreetwearWebsite: React.FC<StreetwearWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FFFFFF] font-mono selection:bg-[#FFE600] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="streetwear" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#111111] border-4 border-white shadow-[12px_12px_0px_#FFE600] space-y-4">
          <div className="flex justify-between items-center text-xs font-black text-[#FFE600] uppercase tracking-widest border-b-2 border-white/40 pb-2">
            <span>SHIBUYA DROP ARCHIVE // 004</span>
            <span>EDITION: 100 PIECES ONLY</span>
          </div>
          <h1 className="text-4xl sm:text-8xl font-black uppercase tracking-tighter text-white">
            HEAVYWEIGHT 500 GSM
          </h1>
          <p className="text-xs sm:text-sm font-bold text-neutral-400 max-w-xl leading-relaxed">
            Loopwheel custom milled French terry, oversized dropped shoulders, double-layered architectural hood, and raw industrial hardware.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#111] border-2 border-white space-y-2">
            <span className="text-[10px] text-[#FFE600] font-black uppercase">SPEC 01</span>
            <h3 className="font-black text-xl uppercase">500 GSM Cotton</h3>
            <p className="text-xs text-neutral-400">Dense heavyweight fleece holding its rigid boxy structure without sagging.</p>
          </div>
          <div className="p-6 bg-[#111] border-2 border-white space-y-2">
            <span className="text-[10px] text-[#FFE600] font-black uppercase">SPEC 02</span>
            <h3 className="font-black text-xl uppercase">Loopwheel Knit</h3>
            <p className="text-xs text-neutral-400">Sluggish vintage tubular loom knitting without horizontal tension or side seams.</p>
          </div>
          <div className="p-6 bg-[#111] border-2 border-white space-y-2">
            <span className="text-[10px] text-[#FFE600] font-black uppercase">SPEC 03</span>
            <h3 className="font-black text-xl uppercase">Garment Pigment Dye</h3>
            <p className="text-xs text-neutral-400">Cold-washed charcoal overdye yielding distinctive vintage seam fading.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="streetwear" />
    </div>
  );
};
