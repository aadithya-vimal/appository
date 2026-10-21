"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sun, Layers, Shield } from "lucide-react";

export const CyanotypeBlueprintWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A2239] text-[#E0F2FE] font-mono selection:bg-white selection:text-[#0A2239] overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-white text-[#0A2239] text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#38BDF8] transition-all shadow-md"
        >
          ← APPOSITORY // PRUSSIAN-CYANOTYPE
        </a>
      )}

      {/* Deep Prussian blue sun print paper grid */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-cyan-400/60 bg-[#0E2E4D] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#38BDF8] uppercase tracking-[0.3em] font-black border-b border-cyan-900/60 pb-3">
            <span>SIR JOHN HERSCHEL CYANO-PROCESS // POTASSIUM FERRICYANIDE SUN PRINT</span>
            <span className="text-white">SOLAR UV EXPOSURE: 8 MINUTES</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Cyanotype Sun &amp;<br /><span className="text-[#38BDF8]">Prussian Blue</span>
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/70 max-w-xl leading-relaxed font-sans font-light">
            Iron salt sensitizers coated onto heavy watercolor paper, contact printed under midday ultraviolet sunlight, and water-washed to reveal crisp pure white technical drafting lines against rich insoluble Prussian blue.
          </p>
        </header>

        {/* Photochemical Process Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "FE3+ ➔ FE2+", label: "Photochemical Reduct", sub: "Iron Salt UV Reaction" },
            { metric: "100% PERMANENT", label: "Prussian Pigment", sub: "Ferric Ferrocyanide" },
            { metric: "8 MIN", label: "Sunlight Exposure", sub: "Direct UV Contact Frame" },
            { metric: "0 RESIDUE", label: "Clean Water Wash", sub: "Non-Toxic Archival Rinse" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-none bg-[#0E2E4D] border border-cyan-400/40 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Historic Cyanotype Applications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              application: "ANNA ATKINS // BRITISH ALGAE",
              year: "1843 First Photographically Illustrated Book",
              desc: "Placing delicate dried seaweed specimens directly onto sensitized sheets to create ethereal white translucent silhouettes.",
            },
            {
              application: "LOCOMOTIVE BLUEPRINTS",
              year: "Industrial Steam Age Drafting",
              desc: "Duplicating massive architectural master plans for bridge spans and locomotives rapidly without tedious hand tracing.",
            },
            {
              application: "HYDROGEN PEROXIDE POPPING",
              year: "Contrast Intensification Bath",
              desc: "Adding a capful of peroxide into the wash tray to instantaneously oxidize the blue into its deepest navy density.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E2E4D] border border-cyan-400/30 space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase">{card.year}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.application}</h3>
              <p className="text-xs text-cyan-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-cyan-400/40 pt-6 flex flex-wrap justify-between text-xs text-cyan-400/60 uppercase tracking-widest font-bold">
          <span>ROYAL OBSERVATORY GREENWICH ARCHIVAL PHOTOGRAMS</span>
          <span>DATED 1842 // SOLAR SENSITIVITY FORMULA</span>
        </footer>
      </div>
    </div>
  );
};
