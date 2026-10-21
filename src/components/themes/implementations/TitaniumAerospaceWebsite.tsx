"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Flame, Compass, Cpu, Zap } from "lucide-react";

export const TitaniumAerospaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#141210] text-[#E7E5E4] font-mono selection:bg-[#818CF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-gradient-to-r from-[#F59E0B] via-[#818CF8] to-[#38BDF8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(129,140,248,0.6)]"
        >
          ← APPOSITORY // GRADE-5-TI-6AL-4V
        </a>
      )}

      {/* Heat-tint anodizing rainbow oxidation */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-stone-600 bg-[#1C1A17] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#818CF8] uppercase tracking-[0.3em] font-black border-b border-stone-700 pb-3">
            <span>LOCKHEED SKUNK WORKS // SR-71 BLACKBIRD TITANIUM FUSELAGE</span>
            <span className="text-[#F59E0B]">CRUISE SPEED: MACH 3.2 (85,000 FT)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Grade 5 Ti-6Al-4V &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#818CF8] to-[#38BDF8]">Thermal Heat-Tint</span>
          </h1>

          <p className="text-xs sm:text-sm text-stone-400 max-w-xl leading-relaxed font-sans font-light">
            Ninety-three percent titanium airframe withstanding 300°C atmospheric friction skin temperatures, natural rainbow flame anodizing, bio-inert medical implants, and unyielding aerospace strength.
          </p>
        </header>

        {/* Metallurgical Alloy Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "950 MPA", label: "Tensile Strength", sub: "Alpha-Beta Microstructure" },
            { metric: "4.43 G/CM³", label: "Alloy Density", sub: "45% Lighter Than Steel" },
            { metric: "1,668°C", label: "Melting Point", sub: "Vacuum Arc Remelted" },
            { metric: "100% INERT", label: "Biocompatibility", sub: "Osseointegration Bone Lock" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#1C1A17] border border-stone-700 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-stone-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Anodizing Voltage Spectrum */}
        <div className="border border-stone-700 rounded-2xl bg-[#171513] p-6 space-y-4">
          <div className="flex justify-between items-center text-xs font-bold uppercase text-[#818CF8] border-b border-stone-800 pb-2">
            <span>ELECTROLYTIC ANODIZING VOLTAGE SPECTRUM</span>
            <span>CONTROLLED OXIDE INTERFERENCE THICKNESS</span>
          </div>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              { voltage: "15 VOLTS // BRONZE GOLD", desc: "Thin 30nm titanium dioxide surface layer refracting warm golden amber light." },
              { voltage: "30 VOLTS // ROYAL PURPLE", desc: "50nm oxide interference film producing rich deep violet luster." },
              { voltage: "65 VOLTS // ELECTRIC CYAN", desc: "90nm thick oxide crystal barrier producing high-voltage turquoise blue." },
            ].map((v, i) => (
              <div key={i} className="p-4 bg-[#201D1A] border border-stone-700 rounded-xl space-y-1">
                <div className="text-xs font-bold text-white uppercase">{v.voltage}</div>
                <p className="text-xs text-stone-400 leading-relaxed font-sans">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-stone-700 pt-6 flex flex-wrap justify-between text-xs font-mono text-stone-500 uppercase tracking-widest font-bold">
          <span>AEROSPACE MATERIAL SPECIFICATION AMS 4928 // ASTM B348</span>
          <span>ULTRASONICALLY INSPECTED ZERO-VOID FORGING</span>
        </footer>
      </div>
    </div>
  );
};
