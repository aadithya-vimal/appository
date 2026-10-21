"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Zap, Compass, FastForward } from "lucide-react";

export const FuturismArtWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#120F0D] text-[#F5EDE0] font-sans selection:bg-[#E50914] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#E50914] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // VELOCITÀ-1909
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#E50914] bg-[#211B17] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#FFB703] relative rotate-[-0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#FFB703] uppercase tracking-[0.3em] font-black border-b-2 border-[#E50914] pb-3">
            <span>F.T. MARINETTI // MANIFESTO OF FUTURISM · LE FIGARO 1909</span>
            <span>VELOCITY &amp; COMBUSTION</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase italic tracking-tighter text-white drop-shadow-[5px_5px_0px_#E50914] leading-none">
            Zang Tumb<br /><span className="text-[#FFB703]">Tuuum!</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-bold">
            "A roaring racing car which seems to run on shrapnel is more beautiful than the Victory of Samothrace!" Speed lines, locomotive boilers, electric street lamps, and simultaneous kinetic energy.
          </p>
        </header>

        {/* Masterpieces of Dynamism */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              artist: "UMBERTO BOCCIONI",
              title: "Unique Forms of Continuity in Space",
              desc: "Bronze figure with aerodynamic flames trailing its striding muscular legs, dissolving the boundary between body and rushing wind.",
            },
            {
              artist: "GIACOMO BALLA",
              title: "Dynamism of a Dog on a Leash",
              desc: "Multiple overlapping phantom silhouettes of moving paws and wagging tail rendering rapid locomotion like chronophotography.",
            },
            {
              artist: "CARLO CARRÀ",
              title: "Interventionist Demonstration",
              desc: "Whirling centrifugal spiral of colliding newspaper typography and slogans radiating outward like an acoustic explosion.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#211B17] border-2 border-[#E50914] space-y-2 shadow-[6px_6px_0px_#000000] hover:scale-105 transition-transform"
            >
              <span className="text-[10px] font-mono text-[#FFB703] font-black uppercase block">
                {item.artist}
              </span>
              <h3 className="text-lg font-black uppercase italic text-white">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#E50914] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-400 uppercase tracking-widest font-black">
          <span>PAROLE IN LIBERTÀ // WORDS IN RADICAL FREEDOM</span>
          <span>WE SING THE LOVE OF DANGER, THE HABIT OF ENERGY &amp; RASHNESS</span>
        </footer>
      </div>
    </div>
  );
};
