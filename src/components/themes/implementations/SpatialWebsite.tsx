"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Volume2, Radio, Sliders, Headphones } from "lucide-react";

export const SpatialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0C0F] text-[#DCE4EE] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#00F0FF] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.5)]"
        >
          ← APPOSITORY // SPATIAL-AUDIO
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-cyan-900/40 rounded-3xl bg-[#11141A] p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs text-[#00F0FF] uppercase tracking-[0.3em] font-bold border-b border-cyan-900/30 pb-3">
            <span>ANECHOIC CHAMBER TESTING // 3D AMBISONIC AUDIO</span>
            <span>REVERBERATION: RT60 &lt; 0.05 SEC</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Spatial Acoustic<br /><span className="text-[#00F0FF]">Resonance</span>
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/70 max-w-xl leading-relaxed font-light">
            Head-Related Transfer Function (HRTF) binaural audio rendering, quadratic residue acoustic diffusers, wedged polyurethane anechoic cones, and 64-channel ambisonic soundfields.
          </p>
        </header>

        {/* Spatial Acoustic Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "64 CHANNELS", label: "Ambisonic Sphere", sub: "Higher-Order HOA 5th" },
            { metric: "0.12 MS", label: "Interaural Time (ITD)", sub: "Ear-to-Ear Phase Delay" },
            { metric: "-9.4 dBA", label: "Background Floor", sub: "Below Hearing Threshold" },
            { metric: "1.24 METER", label: "Wedge Cone Depth", sub: "Cutoff: 68 Hz Low-End" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#11141A] border border-cyan-900/30 space-y-1">
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-300/60">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Acoustic Chamber Systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Schroeder Quadratic Diffuser",
              desc: "Mathematical prime number well depths scattering reflections evenly in all directions without phase cancellations.",
            },
            {
              title: "HRTF Binaural Synthesis",
              desc: "Filtering frequency spectrum based on pinna ear flap geometry to accurately position sound objects in 3D elevation.",
            },
            {
              title: "Floating Spring Plinth Floor",
              desc: "Entire testing chamber decoupled from building foundations via heavy steel coil springs to isolate subway vibration.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#11141A] border border-cyan-900/30 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-cyan-200/60 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-cyan-900/30 pt-6 flex flex-wrap justify-between text-xs text-cyan-400/50 uppercase tracking-widest font-bold">
          <span>SPATIAL AUDIO FORMAT: 7.1.4 DOLBY ATMOS &amp; AMBISONIC B-FORMAT</span>
          <span>CALIBRATED WITH DUMMY HEAD MICROPHONE</span>
        </footer>
      </div>
    </div>
  );
};
