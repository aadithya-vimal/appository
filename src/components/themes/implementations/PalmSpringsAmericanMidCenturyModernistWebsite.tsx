"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sun, 
  Compass, 
  Layers, 
  Sparkles, 
  Maximize2, 
  Eye, 
  RotateCw,
  Home
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AmericanMidCenturyProps {
  isStandalone?: boolean;
}

export const PalmSpringsAmericanMidCenturyModernistWebsite: React.FC<AmericanMidCenturyProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedEstate, setSelectedEstate] = useState<"kaufmann" | "frey" | "twin-palms">("kaufmann");

  return (
    <div className={`relative min-h-screen bg-[#f7eedf] text-[#2c221e] font-sans selection:bg-[#e07a5f] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="american-mid-century" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className="border-b-2 border-[#2c221e] bg-[#f7eedf] px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#e07a5f] text-white flex items-center justify-center font-bold">
              <Sun className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-[#2c221e] font-mono">
                DESERT MODERNISM // PALM SPRINGS
              </h1>
              <p className="text-xs text-[#81b29a] font-mono font-bold">
                POST &amp; BEAM ARCHITECTURE &bull; RICHARD NEUTRA (1946)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-[#81b29a] text-black font-bold uppercase rounded">
              SONORAN DESERT &bull; 34°C
            </span>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#2c221e] leading-tight">
              FLOOR-TO-CEILING GLASS, <br />
              <span className="text-[#e07a5f]">BUTTERFLY ROOFS &amp; POOLSIDE LIVING.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#54433c] font-serif leading-relaxed">
              American desert modernism dissolved the barrier between indoor sanctuary and the dramatic silhouettes of the San Jacinto Mountains. Slender steel mullions, tongue-and-groove cedar ceilings, and natural stone breeze blocks.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-2 border-[#2c221e] font-mono text-xs">
              <div className="bg-white p-4 border border-[#2c221e] shadow-[4px_4px_0px_#e07a5f]">
                <span className="text-[#e07a5f] font-bold block mb-1">POST &amp; BEAM</span>
                <p className="text-neutral-700">Open-plan structural freedom unobstructed by load-bearing interior partition walls.</p>
              </div>
              <div className="bg-white p-4 border border-[#2c221e] shadow-[4px_4px_0px_#81b29a]">
                <span className="text-[#81b29a] font-bold block mb-1">CLERESTORY LIGHT</span>
                <p className="text-neutral-700">High ribbon windows framing desert mountain ridges while maintaining private shade.</p>
              </div>
              <div className="bg-white p-4 border border-[#2c221e] shadow-[4px_4px_0px_#f2cc8f]">
                <span className="text-amber-800 font-bold block mb-1">BREEZE BLOCK</span>
                <p className="text-neutral-700">Geometric decorative concrete screens providing natural cross-ventilation and shadow play.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-2 border-[#2c221e] p-6 space-y-4 shadow-[6px_6px_0px_#2c221e]">
            <h3 className="font-mono text-xs font-bold uppercase border-b border-neutral-300 pb-2">
              CANONICAL DESERT ESTATES
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["kaufmann", "frey", "twin-palms"] as const).map((estate) => (
                <button
                  key={estate}
                  onClick={() => setSelectedEstate(estate)}
                  className={`w-full text-left p-3 rounded border transition-all ${
                    selectedEstate === estate
                      ? "border-[#2c221e] bg-[#f7eedf] font-bold text-black"
                      : "border-neutral-300 text-neutral-600 hover:border-black"
                  }`}
                >
                  <span className="uppercase block font-bold text-[#e07a5f]">
                    {estate === "kaufmann" ? "Kaufmann House // Neutra (1946)" : estate === "frey" ? "Frey House II // Frey (1964)" : "Twin Palms // E. Stewart Williams (1947)"}
                  </span>
                  <span className="text-[11px] font-sans text-neutral-600">
                    {estate === "kaufmann" ? "Iconic steel, glass, and Utah stone pavilion" : estate === "frey" ? "Steel frame cantilevered around natural boulders" : "Sinatra private retreat with piano-shaped pool"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="american-mid-century" />
    </div>
  );
};

export default PalmSpringsAmericanMidCenturyModernistWebsite;
