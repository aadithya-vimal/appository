"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Leaf, Wind, Droplets, BatteryCharging, Sparkles } from "lucide-react";

interface SolarpunkWebsiteProps {
  isStandalone?: boolean;
}

export const SolarpunkWebsite: React.FC<SolarpunkWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeTab, setActiveTab] = useState<"canopy" | "bioreactor" | "commons">("canopy");

  return (
    <div className="relative min-h-screen w-full bg-[#1A2E1A] text-[#F3EFE0] font-sans selection:bg-[#E8A838] selection:text-[#1A2E1A] overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#2D4A2D] text-[#E8A838] border border-[#E8A838]/50 text-xs font-bold uppercase tracking-wider hover:bg-[#E8A838] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // SOLARPUNK
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[36px] bg-gradient-to-br from-[#2D4A2D] to-[#1E361E] border-2 border-[#E8A838] shadow-[0_12px_36px_rgba(232,168,56,0.18)] space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#E8A838] block">
            ECOLOGICAL SYMBIOSIS · DECENTRALIZED SOLAR COMMONS
          </span>
          <h1 className="text-3xl sm:text-6xl font-light tracking-tight text-white">
            Solarpunk Biosphere
          </h1>
          <p className="text-xs sm:text-sm text-[#D1C7A5] max-w-xl leading-relaxed">
            Stained-glass perovskite solar skylights, vertical spirulina bioreactors sequestering carbon, and open heritage seed vaults.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#243B24] border border-[#E8A838]/30 space-y-2">
            <Sun className="w-6 h-6 text-[#E8A838]" />
            <h3 className="font-bold text-white text-base">Biosolar Canopies</h3>
            <p className="text-xs text-[#D1C7A5] leading-relaxed">Translucent stained perovskite glass generating 140 kWh daily.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#243B24] border border-[#E8A838]/30 space-y-2">
            <Droplets className="w-6 h-6 text-[#E8A838]" />
            <h3 className="font-bold text-white text-base">Algal Bioreactors</h3>
            <p className="text-xs text-[#D1C7A5] leading-relaxed">Bioluminescent spirulina columns sequestering urban nitrogen.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#243B24] border border-[#E8A838]/30 space-y-2">
            <Leaf className="w-6 h-6 text-[#E8A838]" />
            <h3 className="font-bold text-white text-base">Seed Sovereignty</h3>
            <p className="text-xs text-[#D1C7A5] leading-relaxed">Open-source drought-tolerant heritage cereal cultivars.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
