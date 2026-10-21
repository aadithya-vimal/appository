"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Sparkles, Power, Flame } from "lucide-react";

interface NeonSignWebsiteProps {
  isStandalone?: boolean;
}

export const NeonSignWebsite: React.FC<NeonSignWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [flicker, setFlicker] = useState(false);

  const triggerFlicker = () => {
    setFlicker(true);
    setTimeout(() => setFlicker(false), 300);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#08080C] text-[#00F0FF] font-mono selection:bg-[#FF0055] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#FF0055] border border-[#FF0055] text-xs font-bold uppercase tracking-wider hover:bg-[#FF0055] hover:text-black transition-all shadow-[0_0_15px_#FF0055]"
        >
          ← APPOSITORY // NEON
        </a>
      )}

      {/* Dark Brick Wall Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000040_1px,transparent_1px),linear-gradient(to_bottom,#00000040_1px,transparent_1px)] bg-[size:40px_20px] pointer-events-none opacity-50" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className={`p-8 sm:p-12 rounded-3xl bg-black/80 border-4 border-[#00F0FF] shadow-[0_0_50px_rgba(0,240,255,0.4)] space-y-4 text-center transition-opacity ${flicker ? "opacity-30" : "opacity-100"}`}>
          <span className="text-xs font-mono font-bold uppercase tracking-[0.4em] text-[#FF0055] block drop-shadow-[0_0_12px_#FF0055]">
            12,000 VOLTS COLD CATHODE GAS DISCHARGE · 60 HZ TRANSFORMER
          </span>
          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-widest text-[#FFFFFF] drop-shadow-[0_0_20px_#00F0FF]">
            NIGHT OWL
          </h1>
          <p className="text-xs sm:text-sm font-mono text-[#00F0FF] max-w-md mx-auto leading-relaxed drop-shadow-[0_0_8px_#00F0FF]">
            Hand-blown lead glass tubing filled with pure neon and argon gas, ionizing at high electrical potentials into brilliant crimson and cyan emission spectra.
          </p>
        </header>

        {/* High Voltage Transformer Toggle */}
        <div className="flex justify-center">
          <button
            onClick={triggerFlicker}
            className="px-6 py-3 rounded-full bg-black text-[#FF0055] border-2 border-[#FF0055] font-black text-xs uppercase tracking-wider hover:bg-[#FF0055] hover:text-black transition-all shadow-[0_0_25px_#FF0055]"
          >
            FLICKER GAS DISCHARGE ⚡
          </button>
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-black border-2 border-[#FF0055] shadow-[0_0_20px_rgba(255,0,85,0.25)] space-y-2">
            <h3 className="font-bold text-[#FF0055] uppercase text-base drop-shadow-[0_0_8px_#FF0055]">Neon Crimson</h3>
            <p className="text-xs text-red-200/80 leading-relaxed font-mono">Pure neon gas emitting characteristic fiery orange-red spectral lines at 640 nm.</p>
          </div>
          <div className="p-6 rounded-2xl bg-black border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.25)] space-y-2">
            <h3 className="font-bold text-[#00F0FF] uppercase text-base drop-shadow-[0_0_8px_#00F0FF]">Argon Cyan</h3>
            <p className="text-xs text-sky-200/80 leading-relaxed font-mono">Argon gas mixed with mercury vapor inside phosphor-coated tubes yielding vibrant electric blue.</p>
          </div>
          <div className="p-6 rounded-2xl bg-black border-2 border-[#FFE600] shadow-[0_0_20px_rgba(255,230,0,0.25)] space-y-2">
            <h3 className="font-bold text-[#FFE600] uppercase text-base drop-shadow-[0_0_8px_#FFE600]">Helium Gold</h3>
            <p className="text-xs text-yellow-200/80 leading-relaxed font-mono">Helium discharge in amber uranium glass producing warm radiant yellow glow.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
