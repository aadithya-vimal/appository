"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Sparkles, Compass, Zap, Flame } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MagneticToroidFieldWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05070C] text-[#F3E8FF] font-mono selection:bg-[#A855F7] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="energy-field" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Magnetic confinement flux surfaces */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#A855F7] bg-[#0E0C1C] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(168,85,247,0.35)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-purple-950 pb-3">
            <span className="text-[#22D3EE]">ITER TOKAMAK CADARACHE // SUPERCONDUCTING D-SHAPED TOROID</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Flame className="w-4 h-4" />
              PLASMA CORE: 150,000,000°C
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#A855F7] via-white to-[#22D3EE] drop-shadow-[0_0_30px_rgba(168,85,247,0.6)] leading-none">
            Magnetic Toroid &amp;<br />Plasma Vortex
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-sans font-light">
            Superconducting niobium-tin coils generating 11.8-Tesla magnetic cages to suspend burning star plasma ten times hotter than the sun's core without touching the tungsten vacuum walls.
          </p>
        </header>

        {/* Fusion Field Benchmarks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "11.8 TESLA", label: "Toroidal Field", sub: "Superconducting Coils" },
            { metric: "150M °C", label: "Core Temperature", sub: "10× Center of the Sun" },
            { metric: "840 M³", label: "Plasma Volume", sub: "D-Shaped Vacuum Vessel" },
            { metric: "Q ≥ 10", label: "Net Energy Gain", sub: "500MW Thermal Output" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#120F24] border-2 border-purple-950 space-y-1">
              <span className="text-[10px] text-[#22D3EE] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Magnetic Confinement Systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "CENTRAL SOLENOID MAGNET",
              desc: "A 1,000-ton electromagnetic pulse transformer inducing 15 million amperes of electrical current directly through the plasma torus.",
            },
            {
              system: "TUNGSTEN ARMORED DIVERTOR",
              desc: "Actively cooled tungsten mono-blocks at the bottom of the vessel extracting helium ash and enduring heat flux equivalent to rocket nozzles.",
            },
            {
              system: "CRYOGENIC VACUUM CRYOSTAT",
              desc: "A massive steel thermos flask maintaining superconducting magnets at 4 Kelvin (-269°C) just meters away from burning fusion plasma.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#120F24] border border-purple-900/40 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.system}</h3>
              <p className="text-xs text-purple-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="energy-field" footerNote={"INTERNATIONAL THERMONUCLEAR EXPERIMENTAL REACTOR (ITER) CADARACHE BRINGING THE POWER OF THE SUN TO THE EARTH"} />
    </div>
  );
};
