"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Search, Mail, Cloud, TrendingUp } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const TwoThousandsWebWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#003399] selection:text-white overflow-x-clip text-left text-xs">
      <ThemeNavbar slug="2000s-web" isStandalone={isStandalone} />
      <div id="hero" className="p-2 sm:p-6">

      <div className="max-w-4xl mx-auto space-y-4">
        {/* Top portal header bar */}
        <div className="bg-gradient-to-b from-[#0044AA] to-[#002266] p-3 text-white flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xl font-black italic tracking-tight">Portal2002!</span>
            <span className="text-[10px] text-blue-200">The Everyday Web Directory</span>
          </div>
          <div className="flex gap-3 text-[11px]">
            <span className="underline cursor-pointer">Make this my Home Page</span>
            <span>·</span>
            <span className="underline cursor-pointer">Free Webmail (6 MB)</span>
          </div>
        </div>

        {/* Search form box */}
        <div className="bg-[#EBF2FA] border border-[#A4C4E8] p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1">
            <span className="font-bold text-[#003399]">Search:</span>
            <input
              type="text"
              placeholder="Search the Web or Directory..."
              className="flex-1 bg-white border border-[#7FA9D6] px-2 py-1 text-xs"
            />
            <button className="bg-[#DDEBFA] border border-[#003399] px-3 py-1 font-bold text-[#003399] hover:bg-[#003399] hover:text-white">
              Search
            </button>
          </div>
          <div className="text-[10px] text-neutral-500">Popular: Kazaa, Napster, Matrix Reloaded</div>
        </div>

        {/* 3-Column Portal Layout */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-[180px_1fr_200px]"}`}>
          {/* Left Column - Directory */}
          <div className="border border-[#CCCCCC] p-3 space-y-3 bg-[#F9F9F9]">
            <div className="bg-[#003399] text-white font-bold px-2 py-0.5 text-[11px]">Channels</div>
            <ul className="space-y-1 text-blue-800 underline">
              <li>Autos &amp; Vehicles</li>
              <li>Entertainment &amp; TV</li>
              <li>Games &amp; MP3s</li>
              <li>Health &amp; Fitness</li>
              <li>Personal Finance</li>
              <li>Travel &amp; Flights</li>
            </ul>
          </div>

          {/* Center Column - News */}
          <div className="border border-[#CCCCCC] p-4 space-y-4">
            <div className="border-b-2 border-[#CC0000] pb-1 text-[#CC0000] font-bold text-sm">
              Today's Top News
            </div>
            <div className="space-y-2">
              <h2 className="font-bold text-sm text-blue-900 underline hover:text-red-700 cursor-pointer">
                High-Speed DSL Broadband Reaches Record Subscriptions in Metropolitan Centers
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Consumers embrace always-on connectivity as cable modem and DSL lines overtake traditional 56k dial-up telephone modems for home web surfing.
              </p>
            </div>
            <div className="border-t border-neutral-200 pt-2 text-[11px] space-y-1 text-blue-800 underline">
              <div>· Tech sector shows stabilization following dot-com valuation adjustment</div>
              <div>· Digital camera shipments surpass film cameras for the first time</div>
              <div>· DVD players become holiday season's most sought-after electronics gift</div>
            </div>
          </div>

          {/* Right Column - Widgets */}
          <div className="border border-[#CCCCCC] p-3 space-y-4 bg-[#F9F9F9]">
            <div className="space-y-1">
              <div className="bg-[#666666] text-white font-bold px-2 py-0.5 text-[10px]">MARKET TICKER</div>
              <div className="space-y-0.5 pt-1">
                <div className="flex justify-between font-bold"><span>DOW</span><span className="text-emerald-700">10,240 ▲ +48</span></div>
                <div className="flex justify-between font-bold"><span>NASDAQ</span><span className="text-emerald-700">1,842 ▲ +14</span></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="bg-[#666666] text-white font-bold px-2 py-0.5 text-[10px]">LOCAL WEATHER</div>
              <div className="pt-1 text-neutral-700">New York, NY: 68°F · Mostly Sunny</div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="2000s-web" footerNote={"Copyright © 2002 Portal Network Inc. · Privacy Policy · Terms of Service"} />
    </div>
  );
};
