"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Orbit, Telescope, Compass } from "lucide-react";

export const DeepSpaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#010206] text-[#E2E8F0] font-sans selection:bg-[#7C3AED] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white text-black text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-neutral-300 transition-all shadow-md"
        >
          ← APPOSITORY // DEEP-SPACE
        </a>
      )}

      {/* Distant faint starfield simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(white_0.5px,transparent_0.5px)] [background-size:32px_32px] opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="space-y-6 pt-6">
          <span className="text-[10px] font-mono uppercase tracking-[0.5em] text-neutral-400 block font-medium">
            JAMES WEBB DEEP FIELD (SMACS 0723) · INFRARED SPECTROMETRY
          </span>
          <h1 className="text-6xl sm:text-9xl font-extralight tracking-tighter text-white leading-none">
            The Cosmic<br /><span className="text-neutral-500">Void</span>
          </h1>
          <p className="text-sm font-light text-neutral-400 max-w-lg leading-relaxed font-sans">
            Light traveling for 13.4 billion years through expanding spacetime. Gravitational lensing arcs, primordial population III stellar nurseries, and cosmic microwave background silence.
          </p>
        </header>

        {/* Deep space astrophysics observations */}
        <div className={`grid gap-8 border-t border-neutral-800 pt-10 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              catalog: "GALAXY GLASS-z12",
              metric: "Redshift z = 12.1",
              desc: "Formed barely 350 million years after the Big Bang, observed in rest-frame ultraviolet shifted into mid-infrared.",
            },
            {
              catalog: "EINSTEIN RING ARC",
              metric: "Mass: 10¹⁵ M☉",
              desc: "Foreground galactic cluster warping the fabric of spacetime into curved magnification arcs.",
            },
            {
              catalog: "COSMIC MICROWAVE (CMB)",
              metric: "2.725 Kelvin",
              desc: "Thermal black-body radiation remnant from the recombination epoch when the universe became transparent.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-3">
              <span className="text-[10px] font-mono text-neutral-400 tracking-wider block font-bold">
                {item.catalog}
              </span>
              <div className="text-2xl font-light text-white font-mono">{item.metric}</div>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest">
          <span>OBSERVATIONAL DATUM: LAGRANGE POINT L2</span>
          <span>CRYOGENIC MIRROR TEMP: 35 KELVIN</span>
        </footer>
      </div>
    </div>
  );
};
