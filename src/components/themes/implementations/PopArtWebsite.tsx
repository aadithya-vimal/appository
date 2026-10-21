"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, MessageCircle, Heart, Star, Flame } from "lucide-react";

interface PopArtWebsiteProps {
  isStandalone?: boolean;
}

export const PopArtWebsite: React.FC<PopArtWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeMood, setActiveMood] = useState<"KABOOM!" | "WOW!" | "POW!">("KABOOM!");

  return (
    <div className="relative min-h-screen w-full bg-[#FFE600] text-black font-sans selection:bg-[#FF0055] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white border-3 border-black text-black font-black text-xs uppercase tracking-wider hover:bg-black hover:text-white transition-all shadow-[3px_3px_0px_#000]"
        >
          ← APPOSITORY // POP-ART
        </a>
      )}

      {/* Halftone Ben-Day Dot Pattern Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#FF0055_22%,transparent_22%)] bg-[size:18px_18px] opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 bg-white border-6 border-black shadow-[12px_12px_0px_#000] rotate-[-1.5deg] space-y-3">
          <div className="inline-block px-3 py-1 bg-[#00F0FF] text-black font-black text-xs uppercase border-2 border-black">
            SILKSCREEN REPETITION · BEN-DAY DOT MATRIX
          </div>
          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tighter leading-none italic drop-shadow-[4px_4px_0px_#FF0055]">
            {activeMood}
          </h1>
          <p className="text-xs sm:text-sm font-black uppercase text-black max-w-xl">
            Commercial packaging, comic melodrama, mass reproduction screenprints, and high-saturation primary pigments.
          </p>
        </header>

        {/* Comic Mood Selector */}
        <div className="flex gap-4 justify-center">
          {(["KABOOM!", "WOW!", "POW!"] as const).map(m => (
            <button
              key={m}
              onClick={() => setActiveMood(m)}
              className={`px-6 py-3 font-black text-base uppercase border-4 border-black shadow-[4px_4px_0px_#000] transition-transform active:translate-x-1 active:translate-y-1 ${
                activeMood === m ? "bg-[#FF0055] text-white rotate-[1deg]" : "bg-white text-black rotate-[-1deg]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#00F0FF] border-4 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase">Andy Warhol Soup</h3>
            <p className="text-xs font-bold leading-snug">Thirty-two mechanical Campbell soup cans elevating commercial packaging to fine art.</p>
          </div>
          <div className="p-6 bg-[#FF0055] text-white border-4 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase text-white">Roy Lichtenstein</h3>
            <p className="text-xs font-bold leading-snug">Comic strip romance melodrama blown up to monumental gallery dimensions.</p>
          </div>
          <div className="p-6 bg-white border-4 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase">Heavy Ink Contours</h3>
            <p className="text-xs font-bold leading-snug">Unapologetic black linework asserting immediate commercial graphic presence.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
