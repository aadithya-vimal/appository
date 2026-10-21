"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Layers, Sliders, Eye } from "lucide-react";

export const BlackAndWhitePhotographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedZone, setSelectedZone] = useState("ZONE V // 18% MIDDLE GRAY");

  return (
    <div className="relative min-h-screen w-full bg-[#111113] text-[#E4E4E7] font-mono selection:bg-white selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-white text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-neutral-300 transition-all shadow-sm"
        >
          ← APPOSITORY // ZONE-SYSTEM-GELATIN
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-neutral-700 bg-[#18181B] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-neutral-400 uppercase tracking-[0.3em] font-black border-b border-neutral-700 pb-3">
            <span>ANSEL ADAMS &amp; GROUP F/64 // 8×10 LARGE FORMAT VIEW CAMERA</span>
            <span className="text-white">GELATIN SILVER BARYTA PRINT</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Zone System &amp;<br /><span className="text-neutral-400">Silver Halide</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Ten distinct tonal zones mapped between total emulsion darkness and unexposed paper white, f/64 aperture pin-sharp depth of field across Yosemite granite walls, and darkroom chemical development.
          </p>
        </header>

        {/* 10-Zone Tonal Scale */}
        <div className="border border-neutral-700 rounded-2xl bg-[#151518] p-6 space-y-4">
          <div className="flex justify-between items-center text-xs font-bold uppercase border-b border-neutral-800 pb-2">
            <span>ZONE SYSTEM TONAL SPECTRUM</span>
            <span className="text-white">{selectedZone}</span>
          </div>

          <div className="grid grid-cols-10 gap-1 h-16 rounded overflow-hidden border border-neutral-600">
            {[
              { z: "0", hex: "bg-[#000000]", name: "ZONE 0 // PURE MAXIMUM BLACK" },
              { z: "I", hex: "bg-[#1A1A1A]", name: "ZONE I // SLIGHT TONAL SEPARATION" },
              { z: "II", hex: "bg-[#333333]", name: "ZONE II // FIRST VISIBLE SHADOW TEXTURE" },
              { z: "III", hex: "bg-[#4D4D4D]", name: "ZONE III // RICH DARK TEXTURED WOOD/CLOTH" },
              { z: "IV", hex: "bg-[#666666]", name: "ZONE IV // AVERAGE DARK FOLIAGE / SHADOW" },
              { z: "V", hex: "bg-[#808080]", name: "ZONE V // 18% NEUTRAL MIDDLE GRAY" },
              { z: "VI", hex: "bg-[#999999]", name: "ZONE VI // AVERAGE CAUCASIAN SKIN TONE" },
              { z: "VII", hex: "bg-[#B3B3B3]", name: "ZONE VII // PALE SKIN / LIGHT CONCRETE" },
              { z: "VIII", hex: "bg-[#CCCCCC]", name: "ZONE VIII // HIGHLIGHT TEXTURE ON WHITE WALL" },
              { z: "IX", hex: "bg-[#E6E6E6]", name: "ZONE IX // PURE GLARE / SPECULAR REFLECTION" },
            ].map((zone) => (
              <button
                key={zone.z}
                onClick={() => setSelectedZone(zone.name)}
                className={`h-full ${zone.hex} hover:opacity-80 transition-opacity flex items-end justify-center pb-1 text-[10px] font-bold ${
                  parseInt(zone.z) > 4 || zone.z === "V" || zone.z === "VI" || zone.z === "VII" || zone.z === "VIII" || zone.z === "IX"
                    ? "text-black"
                    : "text-white"
                }`}
              >
                {zone.z}
              </button>
            ))}
          </div>
        </div>

        {/* Ansel Adams Philosophy */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              pillar: "PREVISUALIZATION",
              desc: "Seeing the finished fine print in the mind's eye before tripping the leaf shutter on the large-format view camera.",
            },
            {
              pillar: "DEVELOPMENT COMPACTION (N-1)",
              desc: "Under-developing high-contrast scenes to compress dynamic range and retain subtle cloud details above sunlit snow.",
            },
            {
              pillar: "CHEMICAL TONING",
              desc: "Selenium bath immersion converting silver grains into silver selenide, extending archival longevity for centuries.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#18181B] border border-neutral-700 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.pillar}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-700 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>YOU DON'T MAKE A PHOTOGRAPH JUST WITH A CAMERA // ANSEL ADAMS</span>
          <span>PRINT ARCHIVE NUMBER: AA-1942-YOS</span>
        </footer>
      </div>
    </div>
  );
};
