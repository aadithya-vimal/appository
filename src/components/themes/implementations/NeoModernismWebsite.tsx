"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Cpu, ShieldCheck, Box, Maximize2 } from "lucide-react";

export const NeoModernismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1A1C20] text-[#E5E7EB] font-sans selection:bg-white selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-neutral-300 transition-all shadow-md"
        >
          ← APPOSITORY // UNIBODY-ALUMINUM
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-neutral-700 rounded-3xl bg-[#23272E] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-400 uppercase tracking-[0.3em] font-bold border-b border-neutral-700 pb-3">
            <span>UNIBODY PRECISION MACHINING // 6000-SERIES ALUMINUM</span>
            <span className="text-emerald-400">TOLERANCE: ±0.005 MM</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light uppercase tracking-tight text-white leading-none">
            Precision Machined<br /><span className="text-neutral-400 font-extralight">Monolith</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-light">
            CNC-milled from a single solid billet of aerospace aluminum, bead-blasted to satin texture, diamond-cut mirror chamfered borders, and laser-drilled microscopic sleep indicators.
          </p>
        </header>

        {/* Neo-Modernist Precision Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "6063 T6", label: "Alloy Spec", sub: "Aerospace Billet" },
            { metric: "0.02 MM", label: "Laser Drilled", sub: "Invisible Indicator" },
            { metric: "DIAMOND CUT", label: "Perimeter Edge", sub: "Mirror Bevel" },
            { metric: "ANODIZED", label: "Oxide Layer", sub: "15 Micron Hard-Coat" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#23272E] border border-neutral-700 space-y-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-bold text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Neo-Modernist Tectonic Pillars */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Monolithic Enclosure",
              desc: "Eliminating visible screws, seams, and cosmetic plastic bezels in favor of an uninterrupted metallic unibody architecture.",
            },
            {
              title: "Micro-Perforated Sensor Array",
              desc: "Hundreds of microscopic holes burned through metal by CNC lasers allowing light and sound to pass without exterior grills.",
            },
            {
              title: "Tactile Magnetics",
              desc: "Neodymium magnet arrays providing crisp, satisfying tactile alignment during connection without moving latches.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#23272E] border border-neutral-700 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-700 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>SIMPLICITY IS NOT THE ABSENCE OF CLUTTER</span>
          <span>IT IS THE INEVITABLE RESOLUTION OF ESSENCE</span>
        </footer>
      </div>
    </div>
  );
};
