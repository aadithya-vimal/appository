"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Sparkles, Sliders, Sun, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const LongExposureTrafficWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#04060E] text-[#F1F5F9] font-sans selection:bg-[#EF4444] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="light-trails" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Long exposure light trail stream */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-red-500/50 pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-mono text-[#EF4444] uppercase tracking-[0.3em] font-bold">
            <span>TOKYO SHUTOKO EXPRESSWAY // 30-SECOND EXPOSURE f/11 ISO 100</span>
            <span className="text-[#F59E0B]">ND1000 10-STOP SOLID GLASS FILTER</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Taillight Ribbons &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF4444] via-[#F59E0B] to-[#38BDF8] font-black italic">Light Trails</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-light">
            Headlights and taillights transforming into uninterrupted ribbons of luminous liquid fire curving through elevated highway interchanges, freezing time into pure continuous motion.
          </p>
        </header>

        {/* Long Exposure Mechanics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              stream: "RED TAILLIGHT STREAMS",
              spec: "650nm Continuous Ruby Ribbons",
              desc: "Cars accelerating down the expressway merge ramp leaving razor-thin parallel crimson streaks that follow highway camber banking.",
            },
            {
              stream: "WHITE LED HEADLIGHT BARS",
              spec: "6,000K Blinding Golden-White Glow",
              desc: "Opposing traffic painting bright white streams across oncoming lanes, illuminating elevated concrete overpass pillars.",
            },
            {
              stream: "MIRROR-SMOOTH ASPHALT WATER",
              spec: "Rain-Drenched Surface Reflections",
              desc: "Wet midnight asphalt turning into a glossy dark mirror doubling every streak of neon and brake light.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800 space-y-2 hover:border-[#EF4444] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.spec}
              </span>
              <h3 className="text-base font-semibold text-white">{item.stream}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="light-trails" footerNote={"HASSELBLAD BULB MODE // CABLE SHUTTER RELEASE TRIGGERED MOTION IS THE ONLY CONSTANT IN THE NOCTURNAL METROPOLIS"} />
    </div>
  );
};
