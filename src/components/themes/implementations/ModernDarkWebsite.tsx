"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Moon, Sparkles, Shield, Terminal, Zap } from "lucide-react";

interface ModernDarkWebsiteProps {
  isStandalone?: boolean;
}

export const ModernDarkWebsite: React.FC<ModernDarkWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#090A0F] text-[#E2E8F0] font-sans selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md border border-white/10"
        >
          ← APPOSITORY // MODERN-DARK
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-[#11131F] border border-white/10 shadow-2xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-sky-400 font-bold uppercase tracking-widest">
            <Moon className="w-4 h-4 text-sky-400" />
            <span>OLED TRUE BLACK · ZERO-WATT EMISSION MATRIX</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-white">
            Contemporary Dark Mode
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Engineered for prolonged nocturnal focus. Subdued slate tones, high-albedo typography, subtle luminescent stroke borders, and zero chromatic glare.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#11131F] border border-white/5 space-y-2">
            <h3 className="font-bold text-white text-base">Photopic Comfort</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Reducing retinal pupillary fatigue during continuous 12-hour engineering shifts.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#11131F] border border-white/5 space-y-2">
            <h3 className="font-bold text-white text-base">OLED Efficiency</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Zero electrical power consumed by deactivated pixels on organic LED panels.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#11131F] border border-white/5 space-y-2">
            <h3 className="font-bold text-white text-base">Luminescent Hierarchy</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Hierarchy communicated through subtle opacity stepping rather than harsh contrasts.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
