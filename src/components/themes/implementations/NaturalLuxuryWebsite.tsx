"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Compass, Sparkles, Moon } from "lucide-react";

export const NaturalLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EDE7DF] text-[#2C2621] font-serif selection:bg-[#8C7D70] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#2C2621] text-[#EDE7DF] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#8C7D70] transition-all shadow-md"
        >
          ← APPOSITORY // NATURE-LUXE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-6 pt-8 border-b border-[#D8CFC5] pb-12">
          <span className="text-[10px] font-sans uppercase tracking-[0.5em] text-[#8C7D70] block font-bold">
            CANYON SANCTUARY RESIDENCES // 2,400 ACRES UNTOUCHED WILDERNESS
          </span>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#2C2621] leading-none">
            Raw Earth &amp;<br /><span className="font-normal text-[#8C7D70]">Refined Quiet</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed font-sans font-light">
            Monolithic rammed earth suites blending seamlessly into Jurassic sandstone cliffs, private heated travertine mineral plunge pools, and unbleached organic linen bedding.
          </p>
        </header>

        {/* Private Sanctuary Suites */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              suite: "THE MESA PAVILION",
              features: "Private Terrace & Stargazing Bed",
              desc: "Framing unobstructed 180-degree sunset views across dramatic desert escarpments and sagebrush plains.",
            },
            {
              suite: "TRAVERTINE POOL VILLA",
              features: "Submerged Desert Limestone",
              desc: "Zero-edge pool carved into natural living rock, kept at 32°C year-round by geothermal heat pumps.",
            },
            {
              suite: "TERRA FIRMA SALON",
              features: "Open Wood-Burning Hearth",
              desc: "Reclaimed walnut timbers and woven wool seating arranged around a monumental steel fireplace.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#D8CFC5] space-y-3 shadow-sm hover:border-[#8C7D70] transition-colors"
            >
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#8C7D70] block font-bold">
                {item.features}
              </span>
              <h3 className="text-2xl font-light italic text-[#2C2621]">{item.suite}</h3>
              <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D8CFC5] pt-8 flex flex-wrap justify-between items-center text-xs font-sans text-[#8C7D70] uppercase tracking-widest">
          <span>SUSTAINABILITY: LEED CERTIFIED PLATINUM ECO-RESORT</span>
          <span>DISCREET ARRIVALS VIA PRIVATE DESERT HELIPAD</span>
        </footer>
      </div>
    </div>
  );
};
