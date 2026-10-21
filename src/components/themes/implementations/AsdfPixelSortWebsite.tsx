"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass, Sliders, ArrowDownUp, Layers } from "lucide-react";

export const AsdfPixelSortWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [threshold, setThreshold] = useState(128);

  return (
    <div className="relative min-h-screen w-full bg-[#05070E] text-[#EDE9FE] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#F59E0B]"
        >
          ← APPOSITORY // ASDF-PIXEL-SORT
        </a>
      )}

      {/* Pixel sort cascading streaks container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#F59E0B] bg-[#0C0F22] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(245,158,11,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#F59E0B] uppercase tracking-[0.3em] font-black border-b border-yellow-950 pb-3">
            <span>KIM ASDF PIXEL SORT ALGORITHM // PROCESSING GLITCH ART DISCIPLINE</span>
            <span className="text-[#06B6D4]">SORT CRITERIA: LUMINANCE (Y &gt; {threshold})</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Luminance Sort &amp;<br /><span className="text-[#F59E0B]">Pixel Cascades</span>
              </h1>
              <p className="text-xs sm:text-sm text-yellow-100/80 max-w-md leading-relaxed font-sans pt-2">
                Scanning consecutive 1D pixel arrays, isolating contiguous spans exceeding brightness thresholds, and sorting color values in ascending order to create melting liquid gravity streaks.
              </p>
            </div>

            {/* Threshold Slider */}
            <div className="p-4 bg-[#141936] border border-[#F59E0B] rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-yellow-300 font-bold uppercase block">LUMA THRESHOLD</span>
              <div className="text-3xl font-black text-white">{threshold}</div>
              <button
                onClick={() => setThreshold((t) => (t >= 200 ? 64 : t + 32))}
                className="px-4 py-2 bg-[#F59E0B] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                SHIFT THRESHOLD (+32)
              </button>
            </div>
          </div>
        </header>

        {/* Sorting Mode Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "QUICKSORT O(N LOG N)", label: "Sorting Engine", sub: "Scanline 1D Array Sort" },
            { metric: "LUMINANCE (Y)", label: "Sort Criterion", sub: "0.299R + 0.587G + 0.114B" },
            { metric: "VERTICAL", label: "Sort Orientation", sub: "Gravity-Fed Color Falls" },
            { metric: "MASKED SPANS", label: "Threshold Bounds", sub: "Preserves Anchor Details" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0C0F22] border border-yellow-900/40 space-y-1">
              <span className="text-[10px] text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-yellow-200/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Pixel Sorting Varieties */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              variety: "BRIGHTNESS INTERVAL SORTING",
              desc: "Sorting pixels only when luminance falls between lower and upper bounds, leaving pure blacks and pure whites untouched.",
            },
            {
              variety: "RADIAL ANGULAR SORT",
              desc: "Tracing concentric circular paths outward from a center point, creating hypnotic spiral vortex pixel bands.",
            },
            {
              variety: "HUE VALUE ORDERING",
              desc: "Reorganizing colors along the rainbow spectrum from red to violet, turning chaotic photographs into clean prismatic spectrums.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0C0F22] border border-yellow-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.variety}</h3>
              <p className="text-xs text-yellow-100/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-yellow-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-yellow-500/50 uppercase tracking-widest font-bold">
          <span>KIM ASDF PROCESSING OPEN-SOURCE PIXEL SORT SPECIFICATION</span>
          <span>DISORDERING THE ORDERLY TO CREATE NEW VISUAL POETRY</span>
        </footer>
      </div>
    </div>
  );
};
