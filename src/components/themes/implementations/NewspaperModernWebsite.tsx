"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { TrendingUp, Clock, Share2, Bookmark } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NewspaperModernWebsiteProps {
  isStandalone?: boolean;
}

export const NewspaperModernWebsite: React.FC<NewspaperModernWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#111111] font-serif selection:bg-[#E53935] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="newspaper-modern" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Ticker Tape */}
        <div className="bg-[#FFF8F0] border-y border-[#E2DDD5] py-1.5 px-4 text-xs font-sans flex items-center justify-between text-[#857F72]">
          <div className="flex gap-6 overflow-x-auto">
            <span>S&P 500 <strong className="text-emerald-700 font-bold">5,648.40 (+0.42%)</strong></span>
            <span>NASDAQ <strong className="text-emerald-700 font-bold">17,879.80 (+0.88%)</strong></span>
            <span>10-YR YIELD <strong className="text-red-600 font-bold">3.88% (-0.04)</strong></span>
          </div>
          <span className="font-mono text-[10px]">NEW YORK EDITION · LATE DISPATCH</span>
        </div>

        {/* Masthead */}
        <header className="border-b-2 border-black pb-4 text-center space-y-2">
          <h1 className="text-4xl sm:text-6xl font-serif font-black tracking-tight uppercase">
            The Financial Chronicle
          </h1>
          <div className="flex justify-between items-center text-xs font-sans uppercase tracking-widest text-[#555] border-t border-black pt-1">
            <span>VOL. CCLXXXII NO. 84</span>
            <span>SATURDAY, AUGUST 29, 2026</span>
            <span>$4.00 GLOBAL PRINT EDITION</span>
          </div>
        </header>

        {/* Lead Story Broadsheet Grid */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4 border-r border-[#E2DDD5] pr-6`}>
            <span className="text-xs font-sans font-black text-red-700 uppercase tracking-widest block">
              BREAKING ANALYSIS // CENTRAL BANK LIQUIDITY
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold leading-tight text-[#0A0A0A]">
              Sovereign Debt Markets Rally as Global Inflation Normalizes to Target
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-justify text-[#2C2C2C]">
              <span className="float-left text-5xl font-serif font-bold leading-none pr-3 pt-1">G</span>
              LOBAL BOND MARKETS surged to three-year highs this morning as institutional investors priced in aggressive monetary easing across the G7 economies. Yield curves steepened sharply as central banks signaled confidence that supply chain shocks have permanently dissipated.
            </p>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} space-y-4`}>
            <div className="p-4 bg-[#F8F8F8] border-l-4 border-black space-y-2">
              <span className="text-xs font-sans font-bold text-[#555] uppercase">MARKET VIEW</span>
              <h3 className="font-serif font-bold text-lg">Tech Valuations Defy Gravity</h3>
              <p className="text-xs font-sans text-[#666] leading-relaxed">Enterprise software multiples expand on autonomous workflow automation gains.</p>
            </div>
            <div className="p-4 bg-[#F8F8F8] border-l-4 border-black space-y-2">
              <span className="text-xs font-sans font-bold text-[#555] uppercase">COMMODITIES</span>
              <h3 className="font-serif font-bold text-lg">Copper Supply Squeeze</h3>
              <p className="text-xs font-sans text-[#666] leading-relaxed">Global electrification demand outpaces Chilean mine production capacity.</p>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="newspaper-modern" />
    </div>
  );
};
