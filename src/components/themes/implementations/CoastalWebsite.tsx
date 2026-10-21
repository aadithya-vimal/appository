"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Wind, Compass, Sun, Anchor } from "lucide-react";

export const CoastalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F5F8FA] text-[#1E3347] font-serif selection:bg-[#4A90E2] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#1E3347] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#4A90E2] transition-all shadow-md"
        >
          ← APPOSITORY // COASTAL-SURF
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#D4E2EC] rounded-3xl bg-white p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-sans text-[#4A90E2] uppercase tracking-[0.3em] font-bold border-b border-[#E8F0F6] pb-3">
            <span>TIDAL OBSERVATION HARBOR // BIG SUR &amp; AMALFI CLIFFS</span>
            <span>HIGH TIDE: 14:18 (+1.8M)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-normal italic tracking-tight text-[#1E3347] leading-none">
            Sea Salt &amp;<br /><span className="text-[#4A90E2]">Tidal Drift</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Sun-bleached driftwood, granite tide pools filled with sea anemones, crashing whitewash surf over pebble beaches, and crisp maritime salt breezes.
          </p>
        </header>

        {/* Coastal Elements */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              element: "GRANITE TIDE POOLS",
              title: "Marine Invertebrate Sanctuaries",
              desc: "Purple sea urchins, ochre sea stars, and hermit crabs thriving in miniature tidal basins between wave swells.",
            },
            {
              element: "DRIFTWOOD & KELP",
              title: "Pacific Bull Kelp Forests",
              desc: "Amber kelp fronds anchoring to seabed rocks, swaying gracefully in rolling sub-surface ocean currents.",
            },
            {
              element: "WEATHERED LIGHTHOUSE",
              title: "Point Reyes Maritime Beacon",
              desc: "First-order Fresnel lens casting rotating sweeping light beams through thick maritime marine layer fog.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#D4E2EC] space-y-2 shadow-sm hover:border-[#4A90E2] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#4A90E2] uppercase tracking-wider block font-bold">
                {item.element}
              </span>
              <h3 className="text-xl font-normal italic text-[#1E3347]">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4E2EC] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>WATER TEMPERATURE: 14.2°C PACIFIC CURRENT</span>
          <span>SWELL DIRECTION: WEST-NORTHWEST 12 SECONDS</span>
        </footer>
      </div>
    </div>
  );
};
