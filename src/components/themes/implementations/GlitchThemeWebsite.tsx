"use client";

import React, { useState } from "react";
import { AlertOctagon, Terminal, Radio, EyeOff, RefreshCw, Zap } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface GlitchThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const GlitchThemeWebsite: React.FC<GlitchThemeWebsiteProps> = ({
  themeName = "Glitch Degradation",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [glitchIntensity, setGlitchIntensity] = useState<"mild" | "heavy">("mild");

  return (
    <div className="relative min-h-screen w-full bg-[#08080C] text-[#00FFCC] font-mono selection:bg-[#FF0055] selection:text-white overflow-x-hidden text-left p-4 sm:p-8">
      {/* VHS Horizontal Tracking Scanline Simulation */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,85,0.04)_50%,rgba(0,255,204,0.04)_50%)] bg-[size:100%_6px] pointer-events-none z-10 animate-pulse" />

      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-1.5 bg-[#12121C] border border-[#FF0055] hover:bg-[#FF0055] hover:text-black text-[#FF0055] text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(255,0,85,0.5)]"
        >
          [ ← ABORT / APPOSITORY ]
        </a>
      )}

      <div className="max-w-5xl mx-auto space-y-8 relative z-20">
        {/* Top Glitch Header */}
        <header className="p-4 bg-[#10101A] border-2 border-[#00FFCC] shadow-[0_0_20px_rgba(0,255,204,0.2)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#FF0055] text-black font-black flex items-center justify-center shadow-[0_0_10px_#FF0055]">
              !X
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-white drop-shadow-[-2px_0_#FF0055] drop-shadow-[2px_0_#00FFCC]">
                {themeName} // NOISE
              </h1>
              <span className="text-[10px] text-[#FF0055] font-bold block">
                SIGNAL DECAY RATE: 84% • CORRUPTED PACKETS DETECTED
              </span>
            </div>
          </div>

          <button
            onClick={() => setGlitchIntensity(glitchIntensity === "mild" ? "heavy" : "mild")}
            className="px-3.5 py-1.5 bg-[#181828] border border-[#FF0055] text-[#FF0055] text-xs font-bold uppercase tracking-wider hover:bg-[#FF0055] hover:text-black transition-colors flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>MODE: {glitchIntensity.toUpperCase()}</span>
          </button>
        </header>

        {/* Glitch Hero Frame */}
        <section className="p-8 bg-[#10101A] border-2 border-[#FF0055] shadow-[0_0_30px_rgba(255,0,85,0.25)] space-y-6 relative overflow-hidden">
          <div className="text-xs text-[#00FFCC] flex items-center justify-between border-b border-[#00FFCC]/30 pb-2">
            <span>MEM_ADDR: 0xDEAD_BEEF</span>
            <span>FRAME SYNC: UNLOCKED</span>
          </div>

          <h2 className={`${isMobileView ? "text-3xl" : "text-5xl sm:text-7xl"} font-black uppercase text-white tracking-tighter leading-none drop-shadow-[-3px_0_#FF0055] drop-shadow-[3px_0_#00FFCC]`}>
            Error is <br />
            <span className="text-[#FF0055]">the aesthetic.</span>
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 font-mono leading-relaxed max-w-xl">
            RGB channel shifting, broken raster horizontal tracking lines, dropped frames, and intentionally exposed buffer overruns. Glitch aesthetics reject seamless digital perfection in favor of raw silicon vulnerability.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-[#00FFCC] hover:bg-white text-black font-black text-xs uppercase tracking-widest shadow-[0_0_15px_#00FFCC] transition-all">
              CORRUPT FRAMEBUFFER ↗
            </button>
            <button className="px-6 py-3 bg-[#181828] border border-[#00FFCC] text-[#00FFCC] font-bold text-xs uppercase tracking-widest hover:bg-[#00FFCC]/20 transition-all">
              DUMP CORE CRASH
            </button>
          </div>
        </section>

        {/* Glitch Artifact Cards Grid */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-4 bg-[#10101A] border border-[#00FFCC] space-y-2">
            <span className="text-[10px] text-[#FF0055] font-black uppercase">ARTIFACT 01</span>
            <h4 className="font-bold text-white text-sm">RGB Chromatic Aberration</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Splitting red and cyan sub-pixels creates disorientation and optical tension.
            </p>
          </div>

          <div className="p-4 bg-[#10101A] border border-[#FF0055] space-y-2">
            <span className="text-[10px] text-[#00FFCC] font-black uppercase">ARTIFACT 02</span>
            <h4 className="font-bold text-white text-sm">Analog VHS Scanlines</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Magnetic tape wear and dropped synchronization lines simulate vintage analog decay.
            </p>
          </div>

          <div className="p-4 bg-[#10101A] border border-[#00FFCC] space-y-2">
            <span className="text-[10px] text-[#FF0055] font-black uppercase">ARTIFACT 03</span>
            <h4 className="font-bold text-white text-sm">Buffer Memory Overflow</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Corrupted hexadecimal strings expose the mechanical infrastructure under the UI.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
