"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Droplets, Compass, Zap } from "lucide-react";

export const LiquidChromeTypographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05050A] text-[#EDEAF5] font-mono selection:bg-[#C084FC] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#C084FC] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_25px_rgba(192,132,252,0.8)]"
        >
          ← APPOSITORY // MOLTEN-MERCURY
        </a>
      )}

      {/* Undulating liquid chrome ripples */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#C084FC] rounded-3xl bg-gradient-to-b from-[#121124] to-[#080812] p-8 sm:p-14 space-y-6 shadow-[0_0_40px_rgba(192,132,252,0.3)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-purple-900/50 pb-3">
            <span className="text-[#22D3EE]">HAJIME SORAYAMA // 3D FLUID MERCURY DYNAMICS</span>
            <span className="text-[#C084FC]">SURFACE TENSION: 486 MN/M</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-white to-[#C084FC] drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] leading-none">
            Molten Chrome &amp;<br />Fluid Ripples
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-sans font-light">
            Viscous liquid metal flowing through virtual zero gravity, ray-traced Fresnel reflections splitting into iridescent cyan and magenta chromatic fringes, and high-tensile 3D typography.
          </p>
        </header>

        {/* Liquid Metal Fluid Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "-38.8°C", label: "Melting Point", sub: "Elemental Mercury (Hg)" },
            { metric: "13.5 G/CM³", label: "Liquid Density", sub: "Ultra-Heavy Fluid" },
            { metric: "0 RESISTANCE", label: "Superconductive", sub: "Sub-Kelvin State" },
            { metric: "RAY MARCHED", label: "SDF Rendering", sub: "Real-Time Volumetric" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0F0E1E] border border-purple-900/50 space-y-1">
              <span className="text-[10px] text-[#22D3EE] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Liquid Metal Typographic Sculptures */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              sculpture: "METALLIC BIO-DROID EMBLEM",
              technique: "Subdivision Surface Smoothing",
              desc: "Organic chrome anatomy curving seamlessly from mechanical ball joints into molten aerodynamic airfoils.",
            },
            {
              sculpture: "CHROMATIC DISPERSION TYPE",
              technique: "Tri-Band Spectral Split",
              desc: "Razor sharp letter edges refracting simulated environment maps into electric violet and turquoise halos.",
            },
            {
              sculpture: "ZERO-G MERCURY SPHERES",
              technique: "Metaball Fusion Geometry",
              desc: "Floating liquid droplets colliding and merging into continuous undulating pools with high surface tension.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0F0E1E] border border-purple-900/50 space-y-2">
              <span className="text-[10px] text-[#C084FC] font-bold uppercase">{card.technique}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.sculpture}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-900/50 pt-6 flex flex-wrap justify-between text-xs text-purple-400/50 uppercase tracking-widest font-bold">
          <span>Y2K CYBERPUNK CHROME REVIVAL // CINEMA 4D OCTANE RENDER</span>
          <span>ROUGHNESS: 0.00 // METALLIC: 1.00</span>
        </footer>
      </div>
    </div>
  );
};
