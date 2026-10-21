"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Sparkles, Moon, Compass, Eye } from "lucide-react";

export const LuminousRadianceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#161233] via-[#0F0A24] to-[#080514] text-[#FAF5FF] font-sans selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#EC4899] text-black text-[10px] uppercase tracking-[0.2em] font-bold hover:scale-105 transition-all shadow-[0_0_25px_rgba(245,158,11,0.5)]"
        >
          ← APPOSITORY // TURRELL-SKYSPACE
        </a>
      )}

      {/* Floating perceptual luminous radiance */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-purple-500/30 rounded-[40px] bg-gradient-to-b from-purple-950/40 via-transparent to-transparent backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-[0_0_80px_rgba(147,51,234,0.15)] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#F59E0B] uppercase tracking-[0.3em] font-bold border-b border-purple-900/40 pb-3">
            <span>JAMES TURRELL // RODEN CRATER PERCEPTUAL SKYSPACE</span>
            <span className="text-purple-300">GANZFELD EFFECT // PURE LIGHT AS MATERIAL</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Aperture Sky &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#EC4899] to-[#A855F7] font-extralight italic">Saturated Light</span>
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-light">
            A knife-edge oval aperture in the ceiling cutting away all perspective cues, letting the dusk sky appear as a solid, vibrant canvas of pure physical color that changes by the minute.
          </p>
        </header>

        {/* Perceptual Light Architecture */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              space: "THE KNIFE-EDGE APERTURE",
              sensory: "Zero Visible Roof Thickness",
              desc: "Milled plaster edges tapering to less than 1mm so the open atmosphere appears suspended within the room like a tactile ceiling panel.",
            },
            {
              space: "GANZFELD COLOR FLOOD",
              sensory: "Loss of Depth Perception",
              desc: "Homogeneous ambient light bathing the curved chamber until eyes lose all focal distance and float in pure boundless color space.",
            },
            {
              space: "DUSK COMPLEMENTARY SHIFT",
              sensory: "Slow Chromatic Meditation",
              desc: "Chamber LED washes cycling slowly into warm amber, forcing the human optical nerve to perceive the twilight sky as intense cobalt indigo.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-purple-950/20 border border-purple-500/20 backdrop-blur-xl space-y-2 hover:border-[#F59E0B] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.sensory}
              </span>
              <h3 className="text-base font-semibold text-white">{item.space}</h3>
              <p className="text-xs text-purple-200/70 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-900/40 pt-6 flex flex-wrap justify-between text-xs font-mono text-purple-400/50 uppercase tracking-widest font-bold">
          <span>LIGHT IS NOT THE MEDIUM THAT REVEALS THE WORK // LIGHT IS THE WORK</span>
          <span>RODEN CRATER VOLCANIC ASH ARCHITECTURE</span>
        </footer>
      </div>
    </div>
  );
};
