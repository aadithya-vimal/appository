"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Navigation, Globe } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const FuturisticWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050914] text-[#E0F2FE] font-sans selection:bg-[#0284C7] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="futuristic" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Aerodynamic luminous curve lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(56,189,248,0.12)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-sky-500/30 rounded-3xl bg-gradient-to-b from-[#0A1428]/90 to-[#060D1A]/90 p-8 sm:p-12 space-y-6 shadow-2xl relative overflow-hidden backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-mono text-sky-400 uppercase tracking-[0.3em] font-bold border-b border-sky-500/20 pb-4">
            <span>NEO-METROPOLIS CITADEL // TIER-1 ARCHOLOGY</span>
            <span>CIVILIZATION LEVEL: KARDASHEV 1.4</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black tracking-tight text-white uppercase leading-none">
            Aero<br /><span className="bg-gradient-to-r from-sky-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">Futurism</span>
          </h1>

          <p className="text-xs sm:text-sm text-sky-200/70 max-w-xl leading-relaxed font-light">
            Trans-orbital transit skyways, room-temperature superconductor maglev corridors, self-repairing metamaterial archologies, and carbon-negative atmospheric scrub towers.
          </p>
        </header>

        {/* Megastructure telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Atmospheric Scrub Towers",
              metric: "-48 GT CO2 / YR",
              desc: "Graphene nanotube filtration catalysts sequestering ambient particulates directly into structural diamondoid bricks.",
            },
            {
              title: "Stratospheric Skyway",
              metric: "Mach 4.8 Maglev",
              desc: "Pressurized vacuum tube guideways connecting intercontinental megacities via magnetic levitation in 45 minutes.",
            },
            {
              title: "Fusion Core Grid",
              metric: "12.8 Terawatts",
              desc: "Magnetically confined deuterium-helium-3 aneutronic fusion reactors powering urban biophilic zones 24/7.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#091122] border border-sky-500/20 space-y-2 hover:border-sky-400/50 transition-colors"
            >
              <span className="text-[10px] font-mono text-sky-400 uppercase tracking-wider block font-bold">
                {item.title}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <p className="text-xs text-sky-200/60 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="futuristic" footerNote={"CIVIC ARCHOLOGY: 2.4 MILLION POPULATION AUTONOMOUS SYSTEM STATUS: OPTIMAL"} />
    </div>
  );
};
