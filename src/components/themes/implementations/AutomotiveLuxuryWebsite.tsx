"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gauge, Wind, Zap, Compass, ChevronRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AutomotiveLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [driveMode, setDriveMode] = useState<"comfort" | "corsa" | "track">("corsa");

  return (
    <div className="relative min-h-screen w-full bg-[#0A0B0E] text-[#ECEFF4] font-sans selection:bg-[#E63946] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="automotive-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Aerodynamic wind-tunnel lines */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(230,57,70,0.03)_50%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-b border-white/10 pb-8 flex flex-wrap justify-between items-end gap-6">
          <div className="space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-[#E63946] font-bold block">
              COACHBUILD ARCHIVE · MODENA ATELIER · 01 OF 24
            </span>
            <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white">
              Veloce GT
            </h1>
            <p className="text-xs text-neutral-400 max-w-md uppercase tracking-wider font-mono">
              Quad-Turbo Hybrid V12 · Carbon-Titanium Monocoque · Active Aerodynamics
            </p>
          </div>

          <div className="flex gap-2 bg-white/5 p-1.5 rounded-xl border border-white/10">
            {(["comfort", "corsa", "track"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setDriveMode(mode)}
                className={`px-3.5 py-1 rounded-lg text-xs font-mono uppercase tracking-wider transition-all ${
                  driveMode === mode
                    ? "bg-[#E63946] text-white font-bold shadow-[0_0_12px_rgba(230,57,70,0.5)]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </header>

        {/* Telemetry specs dashboard */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "Power Output", val: "1,280 HP", sub: "Combined System Peak" },
            { label: "0—100 KM/H", val: "2.18s", sub: "Launch Telemetry" },
            { label: "Max Downforce", val: "840 kg", sub: "@ 280 km/h in Track Trim" },
            { label: "Curb Weight", val: "1,340 kg", sub: "Dry Carbon Specification" },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#111318] border border-white/10 space-y-1 hover:border-[#E63946]/50 transition-colors"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                {item.label}
              </span>
              <div className="text-2xl sm:text-3xl font-black text-white">{item.val}</div>
              <div className="text-[10px] text-neutral-400 font-mono">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Bespoke Craft section */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} pt-4`}>
          {[
            {
              title: "Monocoque Chassis",
              desc: "Carbo-Titanium weave baked under 9 bar pressure in autoclave for torsional rigidity exceeding 54,000 Nm/deg.",
            },
            {
              title: "Aero-Vectoring",
              desc: "Twin servo-actuated rear wings adjusting independently to counterbalance roll yaw during high-G trail braking.",
            },
            {
              title: "Semi-Aniline Interior",
              desc: "Full-grain Scottish hide paired with matte milled aluminium switches and titanium hardware tactile clickers.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-2">
              <h3 className="text-base font-bold text-white uppercase tracking-wider">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="automotive-luxury" />
    </div>
  );
};
