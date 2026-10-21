"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Activity, Flame, ShieldAlert } from "lucide-react";

export const ChaoticWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FFFFFF] font-mono selection:bg-[#FF0033] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#FF0033] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(255,0,51,0.8)] rotate-[2deg]"
        >
          ← APPOSITORY // CHAOS-ENTROPY
        </a>
      )}

      {/* Stochastic noise static */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FF0033] bg-[#0A0003] p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#FFFFFF] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs text-[#FF0033] uppercase tracking-[0.3em] font-black border-b border-[#FF0033]/40 pb-3">
            <span>LORENZ STRANGE ATTRACTOR // DETERMINISTIC NON-LINEAR CHAOS</span>
            <span className="text-white">ENTROPY: ΔS &gt; 0</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-white drop-shadow-[5px_5px_0px_#FF0033] leading-none">
            Stochastic<br /><span className="text-[#FF0033]">Entropy</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Sensitive dependence on initial conditions. The flap of a butterfly's wing in Brazil causing a hurricane in Texas three weeks later. Complete mathematical turbulence.
          </p>
        </header>

        {/* Lorenz attractor differential equations */}
        <div className="border-2 border-white p-6 bg-[#080808] space-y-3">
          <div className="text-xs text-[#FF0033] font-bold uppercase flex justify-between border-b border-neutral-800 pb-2">
            <span>LORENZ SYSTEM DIFFERENTIAL STATE MATRIX</span>
            <span>σ = 10 · ρ = 28 · β = 8/3</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono py-2">
            <div className="p-3 bg-black border border-neutral-800">
              <span className="text-neutral-500 block">AXIS X RATE:</span>
              <div className="text-sm font-bold text-white mt-1">dx/dt = σ(y - x)</div>
            </div>
            <div className="p-3 bg-black border border-neutral-800">
              <span className="text-neutral-500 block">AXIS Y RATE:</span>
              <div className="text-sm font-bold text-white mt-1">dy/dt = x(ρ - z) - y</div>
            </div>
            <div className="p-3 bg-black border border-neutral-800">
              <span className="text-neutral-500 block">AXIS Z RATE:</span>
              <div className="text-sm font-bold text-white mt-1">dz/dt = xy - βz</div>
            </div>
          </div>
        </div>

        <footer className="border-t border-neutral-800 pt-4 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-black">
          <span>EQUILIBRIUM POINT: PERIOD DOUBLING CASCADE BIFURCATION</span>
          <span>ORDER WITHIN TURBULENCE</span>
        </footer>
      </div>
    </div>
  );
};
