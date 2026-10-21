"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Wind, Droplets, Leaf, Activity } from "lucide-react";

export const BiophilicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F7F5] text-[#1B3022] font-sans selection:bg-[#2D6A4F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#2D6A4F] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#1B4332] transition-all shadow-md"
        >
          ← APPOSITORY // BIOPHILIC-ARCH
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#C8D6CD] rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#2D6A4F] uppercase tracking-widest font-bold border-b border-[#E3EBE6] pb-3">
            <span>BOSCO VERTICALE // WELL BUILDING STANDARD PLATINUM</span>
            <span className="text-[#52796F]">INDOOR VOCs: 0.02 PPM</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-light tracking-tight text-[#1B3022]">
            Biophilic Architecture
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Living vertical green walls, natural circadian spectral lighting, acoustic water features, fractal timber geometries, and restorative human-nature connectivity.
          </p>
        </header>

        {/* Biophilic Wellbeing Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "12,000 PLANTS", label: "Living Wall Flora", sub: "Ferns & Epiphytes" },
            { metric: "6500K TO 2700K", label: "Circadian Lighting", sub: "Full Daylight Spectrum" },
            { metric: "35% HUMIDITY", label: "Evapotranspiration", sub: "Passive Comfort Band" },
            { metric: "-22% CORTISOL", label: "Occupant Stress", sub: "Restorative Benefit" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-[#D8E2DC] space-y-1 shadow-sm">
              <span className="text-[10px] text-[#2D6A4F] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-bold text-[#1B3022]">{item.metric}</div>
              <div className="text-[10px] text-neutral-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* 14 Patterns of Biophilic Design */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Visual Connection with Nature",
              desc: "Unimpeded views of diverse living green canopies, fluctuating seasonal foliage, and living organisms.",
            },
            {
              title: "Non-Rhythmic Sensory Stimuli",
              desc: "Gentle breezes rustling through bamboo leaves and dappled sunlight filtering through pergola lattices.",
            },
            {
              title: "Material Connection with Nature",
              desc: "Unvarnished solid oak timber slats, raw limestone blocks, and natural cork acoustic wall paneling.",
            },
          ].map((c, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-[#D8E2DC] space-y-2 shadow-sm">
              <h3 className="text-base font-bold text-[#1B3022] uppercase">{c.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{c.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D8E2DC] pt-4 flex flex-wrap justify-between text-xs text-[#52796F] uppercase tracking-widest font-bold">
          <span>TERRAPIN BRIGHT GREEN // 14 PATTERNS CANON</span>
          <span>HEALING BUILT ENVIRONMENTS</span>
        </footer>
      </div>
    </div>
  );
};
