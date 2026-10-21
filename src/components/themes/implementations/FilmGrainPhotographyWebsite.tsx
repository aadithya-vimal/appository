"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Sparkles, Compass, Sliders, Moon } from "lucide-react";

export const FilmGrainPhotographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [iso, setIso] = useState(1600);

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0C] text-[#E5E7EB] font-mono selection:bg-white selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-white text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-neutral-400 transition-all shadow-md"
        >
          ← APPOSITORY // KODAK-TRI-X-400
        </a>
      )}

      {/* Silver halide film grain container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-neutral-700 bg-[#121216] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-neutral-800 pb-3">
            <span>KODAK TRI-X 400 // 35MM SILVER HALIDE EMULSION</span>
            <span className="text-neutral-400">PUSHED 2 STOPS: ISO {iso} IN D-76</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Silver Halide &amp;<br /><span className="text-neutral-400">Push-Process Grain</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed font-sans pt-2">
                Microscopic clusters of metallic silver crystals suspended in gelatin, pushed two stops in darkroom chemistry to reveal raw, tactile documentary grit and atmospheric contrast.
              </p>
            </div>

            {/* ISO Selector */}
            <div className="p-4 bg-neutral-900 border border-neutral-700 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-neutral-400 font-bold uppercase block">FILM EMULSION SPEED</span>
              <div className="text-3xl font-black text-white">ISO {iso}</div>
              <div className="flex gap-2 justify-center">
                {[400, 800, 1600, 3200].map((v) => (
                  <button
                    key={v}
                    onClick={() => setIso(v)}
                    className={`px-2.5 py-1 text-[10px] font-black rounded ${
                      iso === v ? "bg-white text-black" : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Silver Halide Emulsion Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "TABULAR-GRAIN", label: "Silver Crystal Shape", sub: "Flat Microscopic Hexagons" },
            { metric: "D-76 1:1", label: "Developer Bath", sub: "20°C for 11.5 Minutes" },
            { metric: "RMS = 17", label: "Grain Granularity", sub: "Micro-Densitometer Readout" },
            { metric: "ACID FIXER", label: "Hypo Clearing Agent", sub: "Removes Unexposed Halides" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#121216] border border-neutral-800 space-y-1">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-base sm:text-lg font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-500 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Film Masters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              master: "DAIDO MORIYAMA // TOKYO SHINJUKU",
              style: "Are, Bure, Boke (Grainy, Blurry, Out-of-Focus)",
              desc: "Extreme high-contrast street snapshots capturing raw visceral energy of nocturnal Tokyo alleys with gritty grain.",
            },
            {
              master: "ROBERT CAPA // D-DAY OMAHA BEACH",
              style: "Magnum Photos Darkroom Miracle",
              desc: "Melted emulsion frames drying too fast in darkroom heat cabinets, creating immortal textured historic battle iconography.",
            },
            {
              master: "SEBASTIÃO SALGADO // GOLD MINE",
              style: "Archival Tri-X 400 Tonality",
              desc: "Rich deep tonal gradations capturing 50,000 workers climbing mud ladders in the Brazilian Serra Pelada mine.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#121216] border border-neutral-800 space-y-2">
              <span className="text-[10px] text-neutral-400 font-bold uppercase block">{card.style}</span>
              <h3 className="text-sm font-bold text-white uppercase">{card.master}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>ROCHESTER NEW YORK EMULSION BATCH #7402-KODAK TRI-X</span>
          <span>ANALOG FILM GRAIN HAS SOUL; DIGITAL NOISE HAS ARTIFACTS</span>
        </footer>
      </div>
    </div>
  );
};
