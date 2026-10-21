"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Droplets, Compass, Waves, Eye } from "lucide-react";

export const DeepSeaBioluminescenceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#01060D] text-[#E0F2FE] font-mono selection:bg-[#22D3EE] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#22D3EE] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#22D3EE]"
        >
          ← APPOSITORY // MBARI-HADAL-ABYSS
        </a>
      )}

      {/* Deep sea bioluminescent flash atmosphere */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#22D3EE]/60 rounded-3xl bg-[#04111E] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(34,211,238,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#22D3EE] uppercase tracking-[0.3em] font-black border-b border-cyan-950 pb-3">
            <span>MBARI HADAL SUBMERSIBLE // 4,000 METERS MARIANA TRENCH</span>
            <span className="text-white flex items-center gap-1">
              <Waves className="w-4 h-4 text-cyan-400" />
              LUCIFERIN-LUCIFERASE REACTION
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-white to-[#0D9488] drop-shadow-[0_0_30px_rgba(34,211,238,0.5)] leading-none">
            Luciferin Flash &amp;<br />Abyssal Siphonophore
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/80 max-w-xl leading-relaxed font-sans font-light">
            Ninety percent of creatures living in the perpetual darkness of the deep ocean producing cold living light through substrate oxidation, creating hypnotic electric blue pinwheels to startle predators.
          </p>
        </header>

        {/* Abyssal Organism Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "470 NM", label: "Peak Emission", sub: "Maximum Ocean Water Travel" },
            { metric: "4,000 M", label: "Hadal Depth", sub: "Zero Solar Light Penetration" },
            { metric: "400 ATM", label: "Hydrostatic Pressure", sub: "Deep Sea Ocean Trenches" },
            { metric: "100% COLD", label: "Thermal Efficiency", sub: "Zero Energy Lost as Heat" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#051726] border border-cyan-900/50 space-y-1">
              <span className="text-[10px] text-[#22D3EE] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-400/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Bioluminescent Deep Sea Species */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              species: "ATOLLA JELLYFISH",
              flash: "Bioluminescent Burglar Alarm",
              desc: "Emitting concentric cascading blue shockwave rings when attacked to attract larger apex predators to eat its attacker.",
            },
            {
              species: "BATHOCYROE COMB JELLY",
              flash: "Ciliary Iridescence & Red Photocytes",
              desc: "Beating eight iridescent comb rows while flashing twin luminescent lobes across pitch black pelagic waters.",
            },
            {
              species: "VIPERFISH (CHAULIODUS)",
              flash: "Photophore Barbel Lure",
              desc: "Trailing a glowing bacterial photophore bulb suspended above its needle-like fangs to lure curious prey directly into its jaws.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#051726] border border-cyan-950 space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase">{card.flash}</span>
              <h3 className="text-sm font-bold text-white uppercase">{card.species}</h3>
              <p className="text-xs text-cyan-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-cyan-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-cyan-500/50 uppercase tracking-widest font-bold">
          <span>MONTEREY BAY AQUARIUM RESEARCH INSTITUTE ROV DOC RICKETTS</span>
          <span>THE LARGEST LIVING SPACE ON EARTH IS ILLUMINATED BY LIVING LIGHT</span>
        </footer>
      </div>
    </div>
  );
};
