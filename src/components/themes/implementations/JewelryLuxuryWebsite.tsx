"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gem, Sparkles, ShieldCheck } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const JewelryLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedGem, setSelectedGem] = useState(0);

  const gems = [
    {
      name: "The Celestia Brilliant",
      carats: "14.82 ct",
      clarity: "Type IIa · Flawless",
      color: "D Color (Pure White)",
      cut: "Modified Cushion Brilliant",
      description: "Sourced from the historic Golconda alluvials. Set in 950 platinum prongs with micro-pavé halo.",
    },
    {
      name: "The Muzo Emerald Tear",
      carats: "9.45 ct",
      clarity: "Minor Cedar Wood Oil",
      color: "Vivid Green · Muzo Mine",
      cut: "Pear Brilliant Cut",
      description: "Exceptional saturation exhibiting the celebrated 'jardin' interior crystal pattern.",
    },
    {
      name: "The Ceylon Royal Blue",
      carats: "22.10 ct",
      clarity: "Unheated · SSEF Certified",
      color: "Cornflower Velvet Blue",
      cut: "Octagonal Step Cut",
      description: "Untreated corundum with natural silk needles proving metamorphic provenance.",
    },
  ];

  const current = gems[selectedGem];

  return (
    <div className="relative min-h-screen w-full bg-[#08080A] text-[#EDEAE2] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="jewelry-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Subtle diamond facets backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-14">
        <header className="text-center space-y-4 border-b border-white/10 pb-10">
          <div className="flex justify-center items-center gap-2 text-[#D4AF37] text-xs font-sans tracking-[0.4em] uppercase">
            <Gem className="w-4 h-4" />
            HAUTE JOAILLERIE GENÈVE · EST. 1912
          </div>
          <h1 className="text-5xl sm:text-8xl font-light tracking-tight text-white italic">
            Rare Gems
          </h1>
          <p className="text-xs font-sans text-neutral-400 uppercase tracking-[0.3em] max-w-md mx-auto">
            High Jewelry Creations · Master Cutters &amp; Gemologists
          </p>
        </header>

        {/* Gem selector tabs */}
        <div className="flex justify-center gap-2 sm:gap-4 border-b border-white/10 pb-6">
          {gems.map((g, i) => (
            <button
              key={i}
              onClick={() => setSelectedGem(i)}
              className={`px-4 py-2 rounded-full text-xs font-sans uppercase tracking-wider transition-all ${
                selectedGem === i
                  ? "bg-[#D4AF37] text-black font-bold shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  : "bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* Selected gem display */}
        <div className={`grid gap-8 items-center ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          <div className="p-8 rounded-3xl bg-gradient-to-b from-[#141416] to-[#0A0A0C] border border-[#D4AF37]/30 shadow-2xl relative">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-[#D4AF37]/20 to-white/10 flex items-center justify-center border border-[#D4AF37]/40 shadow-[0_0_30px_rgba(212,175,55,0.2)] mb-6">
              <Gem className="w-12 h-12 text-[#D4AF37]" />
            </div>
            <div className="text-center space-y-1">
              <span className="text-xs font-sans uppercase tracking-widest text-[#D4AF37]">
                Carat Weight
              </span>
              <div className="text-4xl font-light text-white italic">{current.carats}</div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#D4AF37]">
                Gemological Dossier
              </span>
              <h2 className="text-3xl font-light italic text-white">{current.name}</h2>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed pt-2">
                {current.description}
              </p>
            </div>

            <div className={`grid gap-3 pt-4 border-t border-white/10 text-xs font-sans ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div>
                <span className="text-neutral-400 text-[10px] uppercase tracking-wider block">
                  Clarity
                </span>
                <span className="text-white font-medium">{current.clarity}</span>
              </div>
              <div>
                <span className="text-neutral-400 text-[10px] uppercase tracking-wider block">
                  Color Grade
                </span>
                <span className="text-white font-medium">{current.color}</span>
              </div>
              <div className="col-span-2">
                <span className="text-neutral-400 text-[10px] uppercase tracking-wider block">
                  Faceting Profile
                </span>
                <span className="text-white font-medium">{current.cut}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="jewelry-luxury" />
    </div>
  );
};
