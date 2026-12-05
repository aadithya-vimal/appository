"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  TreePine, 
  Sparkles, 
  Layers, 
  Sun, 
  Compass, 
  Wind, 
  Heart, 
  RotateCw,
  CheckCircle2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NordicOrganicProps {
  isStandalone?: boolean;
}

export const NordicOrganicHyggeBiophilicSanctuaryWebsite: React.FC<NordicOrganicProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedWood, setSelectedWood] = useState<"birch" | "pine" | "oak">("birch");

  return (
    <div className={`relative min-h-screen bg-[#f7f5f0] text-[#2c2a26] font-sans selection:bg-[#344e41] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="nordic-organic" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Biophilic Header */}
      <header className="border-b border-[#ded9cb] bg-[#f7f5f0]/90 backdrop-blur px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#344e41] text-white flex items-center justify-center">
              <TreePine className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight uppercase text-[#1c1a17]">
                SKOG // NORDIC ORGANIC SANCTUARY
              </h1>
              <p className="text-xs text-neutral-500 font-mono">
                BIOPHILIC LIVING &bull; ALVAR AALTO CURVED BIRCH
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#e8e4d8] text-[#344e41] font-bold">
              FSC-CERTIFIED NORDIC TIMBER
            </span>
          </div>
        </div>
      </header>

      {/* Main Sanctuary Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-serif text-[#1e1c19] leading-tight">
              Organic curves shaped by <br />
              <span className="italic text-[#588157]">the contours of Finnish lakes.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4a4740] font-serif leading-relaxed">
              Nordic organic design harmonizes human living with the natural rhythms of the sub-arctic forest. Bentwood laminate, tactile woven textiles, and gentle ambient daylight eliminate rigid synthetic boundaries.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#ded9cb] font-serif">
              <div>
                <span className="text-xs font-mono uppercase text-[#344e41] font-bold block mb-1">HYGGE &amp; LAGOM</span>
                <p className="text-xs text-[#5a564e] leading-relaxed">Not too little, not too much; just the right equilibrium of natural warmth.</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-[#344e41] font-bold block mb-1">BIOPHILIC FLOW</span>
                <p className="text-xs text-[#5a564e] leading-relaxed">Integrating living moss walls and natural wood scents into indoor breathing spaces.</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-[#344e41] font-bold block mb-1">DURABILITY</span>
                <p className="text-xs text-[#5a564e] leading-relaxed">Heirloom furniture designed to be loved and repaired across three generations.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border border-[#ded9cb] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-mono text-xs font-bold uppercase text-neutral-600 border-b border-[#eeeae0] pb-2">
              TIMBER GRAIN SELECTION
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["birch", "pine", "oak"] as const).map((wood) => (
                <button
                  key={wood}
                  onClick={() => setSelectedWood(wood)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    selectedWood === wood
                      ? "border-[#344e41] bg-[#f0eee6] font-bold text-black"
                      : "border-[#e5dfd2] text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span className="uppercase block font-bold">
                    {wood === "birch" ? "Karelian Birch (Koivu)" : wood === "pine" ? "Scots Pine (Mänty)" : "Nordic White Oak (Tammi)"}
                  </span>
                  <span className="text-[11px] font-serif text-neutral-500">
                    {wood === "birch" ? "Pale honey luster with wave curls" : wood === "pine" ? "Aromatic resinous grain for rustic warmth" : "Dense structural grain for heavy joinery"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="nordic-organic" />
    </div>
  );
};

export default NordicOrganicHyggeBiophilicSanctuaryWebsite;
