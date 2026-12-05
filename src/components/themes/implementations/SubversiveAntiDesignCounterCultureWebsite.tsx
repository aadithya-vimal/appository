"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Skull, 
  Flame, 
  Zap, 
  Sparkles, 
  Radio, 
  X,
  RotateCcw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AntiDesignProps {
  isStandalone?: boolean;
}

export const SubversiveAntiDesignCounterCultureWebsite: React.FC<AntiDesignProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [chaosMode, setChaosMode] = useState(false);

  return (
    <div className={`relative min-h-screen bg-[#ff0055] text-[#00ffcc] font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="anti-design" isStandalone={isStandalone} />
      <div id="hero">
      {/* Anti-Design Top Bar */}
      <header className="border-b-8 border-black bg-yellow-300 text-black p-4 flex flex-wrap items-center justify-between gap-2 shadow-[8px_8px_0px_#000]">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-black rotate-12">⚡</span>
          <h1 className="text-base sm:text-xl font-black uppercase tracking-tighter transform -rotate-1">
            ANTI.DESIGN // SUBVERSIVE COUNTER-CULTURE
          </h1>
        </div>

        <button
          onClick={() => setChaosMode(!chaosMode)}
          className="px-4 py-2 bg-black text-[#00ffcc] font-black text-xs uppercase border-2 border-white hover:bg-white hover:text-black transition-all"
        >
          CHAOS OVERDRIVE: {chaosMode ? "ACTIVE" : "ARMED"}
        </button>
      </header>

      {/* Main Chaos Layout */}
      <main className="max-w-6xl mx-auto p-6 space-y-12">
        {/* Asymmetrical Floating Boxes */}
        <section className="relative min-h-[460px] flex items-center justify-center">
          {/* Box 1 */}
          <div className="absolute top-4 left-6 max-w-sm p-6 bg-black text-[#fff01f] border-4 border-white shadow-[12px_12px_0px_#00ffcc] transform -rotate-3 z-10">
            <h2 className="text-2xl font-black uppercase mb-2">DESTROY THE GRID</h2>
            <p className="text-xs font-bold leading-relaxed font-sans">
              Proportions were invented to confine you. Typography is a biological organism that breaks boundaries, bleeds across margins, and rejects corporate readability constraints.
            </p>
          </div>

          {/* Box 2 (Overlapping Center) */}
          <div className={`p-8 bg-white text-black border-8 border-black shadow-[16px_16px_0px_#000] max-w-lg z-20 transition-transform duration-200 ${
            chaosMode ? "scale-110 rotate-6" : "rotate-2"
          }`}>
            <span className="text-xs font-black bg-[#ff0055] text-white px-2 py-1 uppercase">
              NO SAFE MARGINS
            </span>
            <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-2 leading-none">
              AESTHETIC VIOLENCE AGAINST MONOTONY
            </h3>
            <p className="text-xs sm:text-sm font-bold mt-4 font-sans text-neutral-800">
              When design becomes invisible, it ceases to be art. We make software that punches through the screen and demands visceral optical engagement.
            </p>
          </div>

          {/* Box 3 */}
          <div className="absolute bottom-4 right-6 max-w-sm p-6 bg-[#00ffcc] text-black border-4 border-black shadow-[10px_10px_0px_#fff] transform rotate-6 z-10">
            <div className="text-xs font-black uppercase mb-1">RADICAL LEGIBILITY</div>
            <p className="text-xs font-bold font-sans">
              If it takes 2 extra seconds to comprehend the layout, those 2 seconds belong to consciousness, not algorithmic autopilot.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="anti-design" footerNote={"© 2026 ANTI.DESIGN GUILD // NO COPYRIGHTS RESERVED • COPY FREELY"} />
    </div>
  );
};
