"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Sparkles, VolumeX, Volume2, Eye, Zap, AlertTriangle } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MaximalismWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [overloadLevel, setOverloadLevel] = useState<number>(3);
  const [chaosSpin, setChaosSpin] = useState<boolean>(false);

  return (
    <div className="relative min-h-screen w-full bg-[#FA00FF] text-black font-sans selection:bg-[#00FF66] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="maximalism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Background Checkerboard & Cheetah Clash Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#FFE600_20%,transparent_20%),radial-gradient(#00F0FF_20%,transparent_20%)] bg-[size:40px_40px] opacity-60 pointer-events-none" />

      {/* Floating Standalone Return Button */}

      {/* Maximalist Multi-Layered Collision Canvas */}
      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        {/* Top High-Voltage Agitation Header */}
        <header className="p-6 bg-[#FFE600] border-8 border-black shadow-[10px_10px_0px_#000] rotate-[-1deg] relative overflow-hidden">
          {/* Overlapping Floating Sticker Badges */}
          <div className="absolute -top-3 right-8 px-4 py-1 bg-[#00FF66] border-3 border-black font-black text-xs uppercase rotate-[12deg] shadow-md">
            MORE IS MORE!
          </div>
          <div className="absolute bottom-2 right-44 px-3 py-1 bg-[#FF0055] text-white border-2 border-black font-black text-[10px] uppercase rotate-[-8deg]">
            ZERO TASTE POLICE
          </div>

          <div className="space-y-2">
            <span className="text-xs font-black uppercase tracking-widest bg-black text-white px-2 py-0.5 inline-block">
              HYPER-DENSITY · VISUAL OVERLOAD MANIFESTO
            </span>
            <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tighter leading-none italic drop-shadow-[4px_4px_0px_#00F0FF]">
              MAXIMALISM: <br />
              <span className="text-[#FF0055] drop-shadow-[4px_4px_0px_#000]">FEAST OF NOISE</span>
            </h1>
            <p className="text-xs sm:text-sm font-black uppercase text-black max-w-xl leading-snug pt-2">
              We wage war on polite beige minimalism. Texture collides with clashing neon; typography refuses to sit peacefully inside invisible grid cells.
            </p>
          </div>
        </header>

        {/* Chaotic Collage Section */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} items-center`}>
          {/* Left Glitz Collision Box (7 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-7"} p-6 sm:p-8 bg-[#00F0FF] border-8 border-black shadow-[12px_12px_0px_#FFE600] rotate-[1.5deg] space-y-4`}>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 fill-current text-black animate-bounce" />
              <span className="font-black text-xs uppercase tracking-widest bg-white px-2 py-0.5 border-2 border-black">
                SENSORY THRESHOLD: OVERLOADED
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-none text-black">
              Sensory abundance is human vitality.
            </h2>

            <p className="text-xs sm:text-sm font-bold uppercase leading-relaxed text-black">
              Why settle for an empty white rectangle when you can have layered foil, comic scream-bubbles, chrome gradients, and electric optical static? Minimalism is corporate cowardice; Maximalism is pure personal expression.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setOverloadLevel((lvl) => (lvl >= 5 ? 1 : lvl + 1))}
                className="px-6 py-3 bg-[#FF0055] text-white font-black text-xs uppercase tracking-widest border-4 border-black shadow-[4px_4px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
              >
                PUMP OVERLOAD: LEVEL {overloadLevel}
              </button>
            </div>
          </div>

          {/* Right Sticker Bomb Field (5 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-5"} space-y-4`}>
            <div className="p-6 bg-[#00FF66] border-6 border-black shadow-[8px_8px_0px_#000] rotate-[-2deg] space-y-2">
              <span className="text-xs font-black uppercase bg-black text-white px-2 py-0.5">RULE NO. 01</span>
              <h3 className="text-2xl font-black uppercase">Clashing Patterns</h3>
              <p className="text-xs font-bold leading-relaxed">
                Checkerboards over polka-dots over leopard print. Harmony is found through relentless volume.
              </p>
            </div>

            <div className="p-6 bg-white border-6 border-black shadow-[8px_8px_0px_#FF0055] rotate-[2deg] space-y-2">
              <span className="text-xs font-black uppercase bg-[#FF0055] text-white px-2 py-0.5">RULE NO. 02</span>
              <h3 className="text-2xl font-black uppercase text-[#FF0055]">Typography As Noise</h3>
              <p className="text-xs font-bold text-black leading-relaxed">
                Stretched outlines, inverted weights, and colliding leading. Words are visual impact before they are text.
              </p>
            </div>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="maximalism" />
    </div>
  );
};
