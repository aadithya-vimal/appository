"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sun, 
  Waves, 
  Compass, 
  Sparkles, 
  Layers, 
  Heart, 
  Wind, 
  RotateCw,
  Anchor
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MediterraneanProps {
  isStandalone?: boolean;
}

export const AegeanCoastMediterraneanSunlightWebsite: React.FC<MediterraneanProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeIsland, setActiveIsland] = useState<"santorini" | "hydra" | "amorgos">("santorini");

  return (
    <div className={`relative min-h-screen bg-[#faf8f2] text-[#2c2720] font-serif selection:bg-[#005bb5] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="mediterranean" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Mediterranean Header */}
      <header className="border-b border-[#e5dfd0] bg-[#faf8f2]/90 backdrop-blur px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#005bb5] text-white flex items-center justify-center font-bold">
              <Sun className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight uppercase text-[#1c1813] font-sans">
                AEGEAN // MEDITERRANEAN SUNLIGHT VILLA
              </h1>
              <p className="text-xs text-neutral-500 font-mono">
                CYCLADIC LIMEWASH &bull; AZURE COAST &bull; TERRACOTTA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#e3edf7] text-[#005bb5] font-bold">
              AEGEAN SEA BREEZE &bull; 26°C
            </span>
          </div>
        </div>
      </header>

      {/* Main Coastal Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-light text-[#1b1712] leading-tight">
              Sun-bleached limewash walls, <br />
              <span className="italic text-[#005bb5]">carved into the volcanic caldera.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4a4237] leading-relaxed">
              Mediterranean vernacular architecture is shaped by intense sunlight and the Aegean wind. Smooth curved stucco, cobblestone courtyards shaded by wild bougainvillea, and terracotta amphorae capturing the golden afternoon light.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#e5dfd0]">
              <div>
                <span className="text-xs font-mono uppercase text-[#005bb5] font-bold block mb-1">CYCLADIC CURVES</span>
                <p className="text-xs text-[#5c5346] leading-relaxed">Soft hand-troweled stucco without harsh corners, naturally deflecting strong coastal winds.</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-[#005bb5] font-bold block mb-1">TERRACOTTA &amp; OLIVE</span>
                <p className="text-xs text-[#5c5346] leading-relaxed">Sun-baked clay tiles and centenary olive wood tables ground the open-air living spaces.</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-[#005bb5] font-bold block mb-1">AZURE LUMINANCE</span>
                <p className="text-xs text-[#5c5346] leading-relaxed">Cobalt blue accents echoing the infinite horizon of the Mediterranean sky and sea.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border border-[#e5dfd0] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-mono text-xs font-bold uppercase text-neutral-600 border-b border-[#eee8da] pb-2">
              CYCLADIC ISLAND ANCHORS
            </h3>

            <div className="space-y-2 font-sans text-xs">
              {(["santorini", "hydra", "amorgos"] as const).map((island) => (
                <button
                  key={island}
                  onClick={() => setActiveIsland(island)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    activeIsland === island
                      ? "border-[#005bb5] bg-[#f0f6fc] font-bold text-black"
                      : "border-[#e5dfd0] text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span className="uppercase font-mono text-[10px] text-[#005bb5] block">
                    {island === "santorini" ? "THIRA // SANTORINI" : island === "hydra" ? "HYDRA // SARONIC GULF" : "AMORGOS // CYCLADES"}
                  </span>
                  <span className="font-serif text-sm">
                    {island === "santorini" ? "Cliffside cave villas & cobalt blue domes" : island === "hydra" ? "Car-free stone amphitheatres & harbor mansions" : "Monastery cliffside limewash in the wind"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="mediterranean" />
    </div>
  );
};

export default AegeanCoastMediterraneanSunlightWebsite;
