"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Wind, 
  Layers, 
  Sparkles, 
  Compass, 
  RotateCw, 
  Maximize2, 
  Flame,
  Radio
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NineteenThirtiesProps {
  isStandalone?: boolean;
}

export const StreamlineModerneAerodynamic1930sWebsite: React.FC<NineteenThirtiesProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedStreamliner, setSelectedStreamliner] = useState<"prr-s1" | "zephyr" | "coldspot">("prr-s1");

  return (
    <div className={`relative min-h-screen bg-[#e8ecf1] text-[#1c222b] font-sans selection:bg-[#3a506b] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="1930s" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Streamlined Header */}
      <header className="border-b-2 border-[#1c222b] bg-[#d9e2ec] px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1c222b] text-white flex items-center justify-center font-bold">
              <Wind className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-black font-mono">
                STREAMLINE MODERNE // 1930S AERODYNAMICS
              </h1>
              <p className="text-xs text-[#3a506b] font-mono font-bold">
                RAYMOND LOEWY &bull; SPEED LINES &bull; TEARDROP INDUSTRIAL DESIGN
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-[#1c222b] text-white font-bold uppercase rounded-full">
              WIND TUNNEL TESTED // 1930–1939
            </span>
          </div>
        </div>
      </header>

      {/* Main Streamlined Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-white border-2 border-[#1c222b] rounded-3xl p-6 sm:p-10 space-y-6 shadow-xl">
            <div className="text-xs font-mono text-[#3a506b] font-bold uppercase border-b border-[#bcccdc] pb-2">
              INDUSTRIAL AERODYNAMICS // THE STREAMLINED DECADE
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black leading-tight">
              HORIZONTAL SPEED WHISKS, <br />
              <span className="text-[#3a506b]">PORTHOLES &amp; TEARDROP BULLETS.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#334e68] font-serif leading-relaxed">
              In response to the economic hardships of the 1930s, designers streamlined locomotives, pencil sharpeners, and ocean liner terminals. Long horizontal grooves, curved nautical corners, and glass block walls projected technological velocity into the future.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#bcccdc] font-mono text-xs">
              <div className="bg-[#f0f4f8] p-4 rounded-2xl border border-[#bcccdc]">
                <span className="text-[#3a506b] font-bold block mb-1 uppercase">SPEED LINES</span>
                <p className="text-neutral-700">Triple horizontal chrome parallel bands creating visual motion on stationary objects.</p>
              </div>
              <div className="bg-[#f0f4f8] rounded-2xl p-4 border border-[#bcccdc]">
                <span className="text-black font-bold block mb-1 uppercase">PORTHOLE WINDOWS</span>
                <p className="text-neutral-700">Circular maritime windows evoking luxury Art Deco transatlantic ocean liners.</p>
              </div>
              <div className="bg-[#f0f4f8] rounded-2xl p-4 border border-[#bcccdc]">
                <span className="text-[#3a506b] font-bold block mb-1 uppercase">CURVED CORNERS</span>
                <p className="text-neutral-700">Eliminating abrupt 90-degree angles in favor of continuous aerodynamic arcs.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-2 border-[#1c222b] rounded-3xl p-6 space-y-4 shadow-xl font-mono text-xs">
            <h3 className="font-bold uppercase text-black border-b border-[#bcccdc] pb-2">
              STREAMLINED MASTERWORKS
            </h3>

            <div className="space-y-2">
              {(["prr-s1", "zephyr", "coldspot"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setSelectedStreamliner(item)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                    selectedStreamliner === item
                      ? "border-[#1c222b] bg-[#d9e2ec] font-bold text-black shadow-md"
                      : "border-[#bcccdc] bg-[#f0f4f8] text-neutral-600 hover:border-black"
                  }`}
                >
                  <span className="uppercase block font-bold text-[#3a506b]">
                    {item === "prr-s1" ? "PRR S1 Locomotive (Loewy, 1939)" : item === "zephyr" ? "Pioneer Zephyr (Budd Co, 1934)" : "Coldspot Refrigerator (Sears, 1935)"}
                  </span>
                  <span className="text-[11px] font-sans text-neutral-600">
                    {item === "prr-s1" ? "140-foot bullet-nosed streamlined steam shroud" : item === "zephyr" ? "Stainless steel diesel train setting speed records" : "First consumer appliance streamlined for mass sale"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="1930s" />
    </div>
  );
};

export default StreamlineModerneAerodynamic1930sWebsite;
