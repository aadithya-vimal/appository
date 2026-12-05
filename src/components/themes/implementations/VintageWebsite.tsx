"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Plane, MapPin, Globe } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface VintageWebsiteProps {
  isStandalone?: boolean;
}

export const VintageWebsite: React.FC<VintageWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EADCC9] text-[#332211] font-serif selection:bg-[#B3442C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="vintage" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#332211] p-8 sm:p-12 bg-[#F2E8D8] shadow-[10px_10px_0px_#B3442C] space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#B3442C] font-bold block">
            PAN AMERICAN AIRWAYS SYSTEM · TRANS-PACIFIC CLIPPER 1936
          </span>
          <h1 className="text-4xl sm:text-7xl font-bold uppercase tracking-tight text-[#1F140A]">
            Fly to the Orient
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#543D28] max-w-md mx-auto leading-relaxed">
            Four-engine Martin M-130 flying boat service from San Francisco to Manila via Honolulu, Midway, and Wake Island.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-white/70 border-2 border-[#332211] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#B3442C] font-bold">LEG I</span>
            <h3 className="font-serif text-xl text-[#1F140A]">San Francisco to Hawaii</h3>
            <p className="text-xs font-sans text-[#543D28] leading-relaxed">2,400 nautical miles cruising at 8,000 feet above the Pacific trade winds.</p>
          </div>
          <div className="p-6 bg-white/70 border-2 border-[#332211] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#B3442C] font-bold">LEG II</span>
            <h3 className="font-serif text-xl text-[#1F140A]">Midway Lagoon Mooring</h3>
            <p className="text-xs font-sans text-[#543D28] leading-relaxed">Overnight rest at the Pan American hotel compound on coral atoll sands.</p>
          </div>
          <div className="p-6 bg-white/70 border-2 border-[#332211] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#B3442C] font-bold">LEG III</span>
            <h3 className="font-serif text-xl text-[#1F140A]">Manila Bay Arrival</h3>
            <p className="text-xs font-sans text-[#543D28] leading-relaxed">Water landing alongside Cavite naval base beneath tropical palm groves.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="vintage" />
    </div>
  );
};
