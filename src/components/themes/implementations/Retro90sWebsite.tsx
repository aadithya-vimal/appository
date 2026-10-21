"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Zap, Flame, Radio } from "lucide-react";

interface Retro90sWebsiteProps {
  isStandalone?: boolean;
}

export const Retro90sWebsite: React.FC<Retro90sWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1F1D1A] text-[#F3ECE0] font-sans selection:bg-[#E11D48] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#E11D48] text-white text-xs font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-[4px_4px_0px_#000]"
        >
          ← APPOSITORY // 90S-ZINE
        </a>
      )}

      {/* Photocopied Xerox Noise Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#00000030_1px,transparent_1px)] bg-[size:8px_8px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#2D2A26] border-4 border-black shadow-[10px_10px_0px_#E11D48] rotate-[-1deg] space-y-4">
          <div className="inline-block px-3 py-1 bg-black text-[#E11D48] font-black text-xs uppercase tracking-widest">
            XEROX CASSETTE CULTURE · SEATTLE & OLYMPIA 1993
          </div>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tighter text-white drop-shadow-[3px_3px_0px_#000]">
            GRUNGE DISTRO
          </h1>
          <p className="text-xs sm:text-sm font-bold text-neutral-300 max-w-xl leading-relaxed">
            Distorted typewriter text, ripped duct tape borders, high-contrast photocopier burn, analog cassette mail-order catalogs, and underground DIY ethos.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#26231F] border-2 border-black rotate-[1deg] space-y-2 shadow-[4px_4px_0px_#000]">
            <span className="text-[10px] text-[#E11D48] font-black uppercase">CASSETTE DROP</span>
            <h3 className="font-black text-xl uppercase text-white">4-Track Tascam</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">Basement demo tapes recorded straight to high-bias chrome magnetic tape.</p>
          </div>
          <div className="p-6 bg-[#26231F] border-2 border-black rotate-[-1.5deg] space-y-2 shadow-[4px_4px_0px_#000]">
            <span className="text-[10px] text-[#E11D48] font-black uppercase">ZINE PRINTING</span>
            <h3 className="font-black text-xl uppercase text-white">Midnight Kinko's</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">Stapled half-letter zines printed illicitly on graveyard shift photocopiers.</p>
          </div>
          <div className="p-6 bg-[#26231F] border-2 border-black rotate-[0.5deg] space-y-2 shadow-[4px_4px_0px_#000]">
            <span className="text-[10px] text-[#E11D48] font-black uppercase">DISTRO NETWORK</span>
            <h3 className="font-black text-xl uppercase text-white">Postal PO Box</h3>
            <p className="text-xs text-neutral-400 leading-relaxed">Two dollars cash tucked inside brown paper envelopes sent through US Mail.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
