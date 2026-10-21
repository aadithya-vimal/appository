"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Eye, Layers, Compass } from "lucide-react";

export const HolographicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#040C14] text-[#E0F9FF] font-mono selection:bg-[#00FFCC] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#00FFCC] via-[#38BDF8] to-[#FF00AA] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:opacity-90 transition-all shadow-[0_0_20px_rgba(0,255,204,0.5)]"
        >
          ← APPOSITORY // HOLOGRAPHIC
        </a>
      )}

      {/* Iridescent diffraction shimmer */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,255,204,0.06)_0%,rgba(255,0,170,0.06)_50%,rgba(56,189,248,0.06)_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-[#00FFCC]/30 rounded-3xl bg-[#081826]/80 p-8 sm:p-12 space-y-4 shadow-[0_0_50px_rgba(0,255,204,0.1)] backdrop-blur-md">
          <div className="flex justify-between items-center text-[10px] text-[#00FFCC] uppercase tracking-[0.3em] font-black border-b border-[#00FFCC]/20 pb-3">
            <span>SPATIAL LIGHT MODULATOR // ELECTRO-HOLOGRAPHIC EMULSION</span>
            <span>WAVELENGTH: 532NM COHERENT LASER</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight bg-gradient-to-r from-[#00FFCC] via-[#38BDF8] to-[#FF00AA] bg-clip-text text-transparent">
            Holography
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/70 max-w-xl leading-relaxed">
            True optical wavefront reconstruction: laser interference fringe patterns reproducing full horizontal and vertical motion parallax without stereoscopic glasses.
          </p>
        </header>

        {/* Holographic parameters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Interference Fringe Density",
              spec: "3,000 Lines / MM",
              desc: "Photopolymer medium recording microscopic phase differences between object beam and reference beam.",
            },
            {
              title: "Full Parallax Angle",
              spec: "110° Viewing Cone",
              desc: "Observer moves freely around the focal volume while occlusion and light reflections shift naturally in real-time.",
            },
            {
              title: "RGB Chromatic Coherence",
              spec: "RGB Laser Diodes",
              desc: "Simultaneous 450nm, 532nm, and 640nm laser stimulation recreating the complete human visual chromatic gamut.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#081826] border border-[#00FFCC]/20 space-y-2 hover:border-[#00FFCC]/60 transition-colors"
            >
              <span className="text-[10px] text-[#00FFCC] font-bold uppercase">{item.spec}</span>
              <h3 className="text-base font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-cyan-200/60 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#00FFCC]/20 pt-4 flex flex-wrap justify-between text-xs text-[#00FFCC]/50 uppercase tracking-widest font-bold">
          <span>OPTICAL EMULSION: SILVER HALIDE ULTRA-FINE GRAIN</span>
          <span>DIFFRACTION EFFICIENCY: 88.4%</span>
        </footer>
      </div>
    </div>
  );
};
