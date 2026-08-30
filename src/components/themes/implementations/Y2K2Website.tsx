"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Disc, Sparkles, Radio, Music } from "lucide-react";

interface Y2K2WebsiteProps {
  isStandalone?: boolean;
}

export const Y2K2Website: React.FC<Y2K2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0C16] text-[#E0E7FF] font-sans selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#FF00AA] text-black text-xs font-black uppercase tracking-wider hover:opacity-90 transition-all shadow-[0_0_15px_#00F0FF]"
        >
          ← APPOSITORY // CYBER-2000
        </a>
      )}

      {/* Holographic Iridescent Sheen */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,240,255,0.1)_0%,rgba(255,0,170,0.1)_50%,rgba(255,230,0,0.1)_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[48px] bg-gradient-to-b from-white/20 via-white/5 to-transparent border-2 border-[#00F0FF] shadow-[0_0_50px_rgba(0,240,255,0.3)] backdrop-blur-xl space-y-4 text-center">
          <span className="text-xs font-mono font-black uppercase tracking-[0.4em] text-[#00F0FF] block drop-shadow-[0_0_8px_#00F0FF]">
            MILLENNIUM BUG SURVIVOR · CD-ROM & METALLIC PUFF
          </span>
          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight bg-gradient-to-r from-[#00F0FF] via-white to-[#FF00AA] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,240,255,0.5)]">
            CYBER Y2K
          </h1>
          <p className="text-xs sm:text-sm font-mono text-indigo-200 max-w-xl mx-auto leading-relaxed">
            Translucent Bondi Blue iMac enclosures, Oakley aerodynamic wraparound sunglasses, metallic puffer jackets, and futuristic rave techno loops.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-3xl bg-white/10 border border-[#00F0FF]/40 backdrop-blur-md space-y-2">
            <h3 className="font-black text-xl uppercase text-[#00F0FF]">Holographic Disc</h3>
            <p className="text-xs text-indigo-100 leading-relaxed font-mono">Rainbow diffraction grating reflections shimmering across polycarbonate CD-ROMs.</p>
          </div>
          <div className="p-6 rounded-3xl bg-white/10 border border-[#FF00AA]/40 backdrop-blur-md space-y-2">
            <h3 className="font-black text-xl uppercase text-[#FF00AA]">Translucent Shells</h3>
            <p className="text-xs text-pink-100 leading-relaxed font-mono">Injection-molded frosted colored plastics revealing motherboard circuit traces.</p>
          </div>
          <div className="p-6 rounded-3xl bg-white/10 border border-[#FFE600]/40 backdrop-blur-md space-y-2">
            <h3 className="font-black text-xl uppercase text-[#FFE600]">Blobject Design</h3>
            <p className="text-xs text-yellow-100 leading-relaxed font-mono">Organic bulbous curvilinear geometry rejecting rigid industrial rectangularity.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
