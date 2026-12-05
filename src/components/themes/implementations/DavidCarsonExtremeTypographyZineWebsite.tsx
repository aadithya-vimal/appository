"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Sparkles, 
  Flame, 
  RotateCw, 
  Eye, 
  Radio 
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ExtremeTypoProps {
  isStandalone?: boolean;
}

export const DavidCarsonExtremeTypographyZineWebsite: React.FC<ExtremeTypoProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className={`relative min-h-screen bg-[#111] text-[#fff] font-sans antialiased selection:bg-[#ff0055] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="extreme-typography" isStandalone={isStandalone} />
      <div id="hero">
      {/* Extreme Typography Masthead */}
      <header className="border-b-4 border-white bg-black p-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-baseline space-x-2">
          <span className="text-4xl sm:text-6xl font-black uppercase tracking-tighter transform -rotate-2">
            RAY.GUN
          </span>
          <span className="text-xs font-mono text-[#ff0055] font-black">VOL. 99 // D. CARSON</span>
        </div>
        <div className="text-xs font-mono border-2 border-white px-3 py-1 font-bold">
          DON&apos;T MISTAKE LEGIBILITY FOR COMMUNICATION
        </div>
      </header>

      {/* Main Chaotic Typographic Canvas */}
      <main className="max-w-6xl mx-auto p-6 sm:p-12 space-y-16">
        <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
          {/* Giant Background Watermark Character */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <span className="text-[280px] sm:text-[400px] font-black tracking-tighter text-neutral-500 transform -rotate-12">
              TYPE
            </span>
          </div>

          {/* Overlapping Text Blocks */}
          <div className="relative z-10 space-y-6 max-w-2xl text-center sm:text-left">
            <div className="text-5xl sm:text-8xl font-black tracking-tighter uppercase leading-[0.85] transform -rotate-1 text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-yellow-300 to-cyan-400">
              EXPRESSIVE CHAOS.
            </div>

            <div className="p-6 bg-black/90 border-4 border-white shadow-[10px_10px_0px_#ff0055] transform rotate-2 max-w-lg">
              <p className="text-xs sm:text-sm font-mono leading-relaxed text-neutral-200">
                Letters are not merely semantic vessels for language. They are architectural gestures of velocity, mood, emotional frequency, and optical vibration.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="extreme-typography" footerNote={"© 2026 EXPERIMENTAL TYPOGRAPHIC COLLECTIVE // NO GRID CONSTRAINTS"} />
    </div>
  );
};
