"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Mountain, Compass, MapPin, Sparkles } from "lucide-react";

export const TopographicSurveyContourWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E6] text-[#2C1E14] font-serif selection:bg-[#9A3412] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#9A3412] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-[#2C1E14] transition-all shadow-md"
        >
          ← APPOSITORY // USGS-TOPOGRAPHIC-7.5M
        </a>
      )}

      {/* Topographic contour map parchment layout */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#2C1E14] bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#9A3412]">
          <div className="flex justify-between items-center text-xs font-mono text-[#9A3412] uppercase tracking-[0.3em] font-black border-b-2 border-[#2C1E14] pb-3">
            <span>UNITED STATES GEOLOGICAL SURVEY (USGS) // 7.5-MINUTE TOPOGRAPHIC QUADRANGLE</span>
            <span className="text-[#0284C7]">SCALE 1:24,000 // CONTOUR INTERVAL: 20 FT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-[#2C1E14] leading-none">
            Index Contours &amp;<br /><span className="text-[#9A3412]">Elevation Spans</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Continuous elevation isolines connecting points of equal height above sea level, index contours every 100 feet in heavy sienna ink, ridge saddles, cliff precipices, and mountain summits.
          </p>
        </header>

        {/* Survey Elevation Landmarks */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              landmark: "PEAK SUMMIT // BM 4,210",
              feat: "Concentric Closed Isolines",
              desc: "Highest elevation point marked with a brass bench mark tablet stamped with exact triangulation coordinates.",
            },
            {
              landmark: "RIDGE SADDLE (COL)",
              feat: "Hourglass Contour Neck",
              desc: "A low pass between two peaks where contour lines pinch together into narrow parallel corridors.",
            },
            {
              landmark: "SHEER GRANITE CLIFF",
              feat: "Fused Contour Stacking",
              desc: "Dozens of 20-foot contour lines converging so tightly they appear as solid sienna bands indicating vertical drops.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-[#2C1E14] space-y-2 shadow-[4px_4px_0px_#2C1E14] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <span className="text-[10px] font-mono text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.feat}
              </span>
              <h3 className="text-base font-bold uppercase text-[#2C1E14]">{item.landmark}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#2C1E14] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>FOR SALE BY U.S. GEOLOGICAL SURVEY, DENVER COLORADO OR RESTON VIRGINIA</span>
          <span>MAGNETIC DECLINATION: 13.5° EAST // NAD83 DATUM</span>
        </footer>
      </div>
    </div>
  );
};
