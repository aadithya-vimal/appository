"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Sparkles, Compass, Moon } from "lucide-react";

export const RadialGlowOrbWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#02040A] text-[#FDF4FF] font-sans selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#7C3AED] text-black text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:scale-105 transition-all shadow-[0_0_20px_#F59E0B]"
        >
          ← APPOSITORY // RADIAL-STELLAR-ORB
        </a>
      )}

      {/* Centered luminous radial glow orb */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-white/20 rounded-[40px] bg-gradient-to-b from-white/[0.06] via-transparent to-transparent backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-[0_0_100px_rgba(245,158,11,0.2)] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#F59E0B] uppercase tracking-[0.3em] font-bold border-b border-white/10 pb-3">
            <span>STELLAR RADIANCE // INVERSE-SQUARE LAW SPHERICAL FALLOFF</span>
            <span className="text-purple-300">SOLAR LUMINOSITY: 3.828 × 10²⁶ WATTS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Radial Corona &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#7C3AED] font-extralight italic">Solar Core</span>
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-light">
            An incandescent luminous sphere emitting concentric circular layers of photons that soften according to the inverse-square law, creating breathtaking cosmic halos against the infinite deep void.
          </p>
        </header>

        {/* Concentric Halo Radial Layers */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              layer: "INNER PHOTOSPHERE CORE",
              glow: "5,800K Pure Golden Light",
              desc: "The blinding high-density nucleus where nuclear fusion photons escape into the spatial expanse with maximum radiometric intensity.",
            },
            {
              layer: "MIDDLE CHROMOSPHERE HALO",
              glow: "Ionized Hydrogen Balmer Red",
              desc: "A soft, warm amber envelope where magnetic reconnection loops launch incandescent plasma filaments into the corona.",
            },
            {
              layer: "OUTER CORONAL STREAMER",
              glow: "1,000,000K Diffuse Violet Glow",
              desc: "Whisper-thin celestial atmospheric rays extending millions of kilometers into interstellar vacuum like gossamer silk.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-purple-950/20 border border-purple-500/20 backdrop-blur-xl space-y-2 hover:border-[#F59E0B] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.glow}
              </span>
              <h3 className="text-base font-semibold text-white">{item.layer}</h3>
              <p className="text-xs text-purple-200/70 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-xs font-mono text-purple-400/50 uppercase tracking-widest font-bold">
          <span>SPHERICAL LIGHT RADIATION (E = I / R²) // ASTROPHYSICAL SIMULATION</span>
          <span>THE LIGHT RADIATES EQUALLY IN ALL DIRECTIONS</span>
        </footer>
      </div>
    </div>
  );
};
