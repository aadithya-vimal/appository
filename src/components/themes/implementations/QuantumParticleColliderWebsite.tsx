"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Atom, Sparkles, Compass, Zap, Target } from "lucide-react";

export const QuantumParticleColliderWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#03040A] text-[#EDE9FE] font-mono selection:bg-[#FACC15] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FACC15] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#FACC15]"
        >
          ← APPOSITORY // CERN-13.6TEV-COLLIDER
        </a>
      )}

      {/* Particle collision event tracks */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#FACC15] rounded-3xl bg-[#090C1A] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(250,204,21,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#FACC15] uppercase tracking-[0.3em] font-black border-b border-yellow-950 pb-3">
            <span>CERN LARGE HADRON COLLIDER // ATLAS 13.6 TEV PROTON COLLISION</span>
            <span className="text-[#06B6D4]">EVENT ID: 492019-BETA // HIGGS ➔ 4 MUONS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] via-white to-[#06B6D4] drop-shadow-[0_0_30px_rgba(250,204,21,0.5)] leading-none">
            Higgs Boson &amp;<br />Helical Tracks
          </h1>

          <p className="text-xs sm:text-sm text-yellow-100/80 max-w-xl leading-relaxed font-sans font-light">
            Protons colliding at 99.9999991% the speed of light inside a 2-Tesla solenoid magnetic field, scattering sprays of pions, kaons, and muons curving in mathematical Lorentz spirals.
          </p>
        </header>

        {/* Subatomic Collision Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "13.6 TEV", label: "Center-of-Mass Energy", sub: "Proton-Proton Collision" },
            { metric: "125.11 GEV", label: "Higgs Mass Peak", sub: "Standard Model Scalar Boson" },
            { metric: "2.0 TESLA", label: "Magnetic Field", sub: "Superconducting Solenoid" },
            { metric: "40 MHZ", label: "Bunch Crossing Rate", sub: "1 Billion Collisions/Sec" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#080B18] border border-yellow-900/40 space-y-1">
              <span className="text-[10px] text-[#FACC15] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-yellow-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Detector Sub-Systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "INNER SILICON PIXEL TRACKER",
              desc: "100 million silicon pixels measuring charged particle trajectories within 10 microns of the primary collision vertex.",
            },
            {
              system: "LIQUID ARGON CALORIMETER",
              desc: "Absorbing electrons and photons in accordioned steel-lead plates to measure their total deposited kinetic energy.",
            },
            {
              system: "OUTER MUON SPECTROMETER",
              desc: "Toroidal air-core magnets bending penetrating muons across giant gas drift tube chambers at the detector perimeter.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#080B18] border border-yellow-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.system}</h3>
              <p className="text-xs text-yellow-100/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-yellow-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-yellow-500/50 uppercase tracking-widest font-bold">
          <span>EUROPEAN ORGANIZATION FOR NUCLEAR RESEARCH (CERN) // GENEVA SWITZERLAND</span>
          <span>UNVEILING THE FUNDAMENTAL BUILDING BLOCKS OF THE UNIVERSE</span>
        </footer>
      </div>
    </div>
  );
};
