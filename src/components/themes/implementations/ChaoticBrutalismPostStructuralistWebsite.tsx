"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Box, 
  Layers, 
  Terminal, 
  Cpu, 
  Sparkles, 
  ArrowUpRight,
  Maximize2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ChaoticBrutalismProps {
  isStandalone?: boolean;
}

export const ChaoticBrutalismPostStructuralistWebsite: React.FC<ChaoticBrutalismProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className={`relative min-h-screen bg-[#1c1c1c] text-neutral-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="chaotic-brutalism" isStandalone={isStandalone} />
      <div id="hero">
      {/* Brutalist Masthead */}
      <header className="border-b-4 border-neutral-100 bg-black p-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-neutral-100 text-black font-black flex items-center justify-center text-xs">
            ■
          </div>
          <div>
            <h1 className="text-sm font-black uppercase tracking-widest text-neutral-100">
              BRUTAL.ARCH // POST-STRUCTURAL MONOLITH
            </h1>
            <p className="text-[10px] text-neutral-500">RAW CONCRETE COMPUTATIONAL SCENOGRAPHY</p>
          </div>
        </div>

        <div className="text-xs font-black bg-neutral-800 text-neutral-200 border-2 border-neutral-600 px-3 py-1">
          SLAB_REF: #8801
        </div>
      </header>

      {/* Main Chaotic Slab Layout */}
      <main className="max-w-6xl mx-auto p-6 space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Monolith Card */}
          <div className="lg:col-span-8 border-4 border-neutral-100 bg-[#282828] p-6 sm:p-10 shadow-[12px_12px_0px_#000] space-y-6">
            <span className="text-xs font-black uppercase bg-neutral-100 text-black px-2.5 py-1">
              SECTION 01: MONOLITHIC TECTONICS
            </span>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none text-white">
              Architecture as Unvarnished Raw Substance
            </h2>

            <p className="text-sm text-neutral-300 leading-relaxed font-sans font-light">
              We reject polished glass-morphism and decorative gradients. The digital surface must expose its underlying scaffolding, harsh rectangular coordinates, and heavyweight concrete foundations.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t-2 border-neutral-600 text-xs">
              <div className="p-3 bg-black border-2 border-neutral-500">
                <span className="text-[9px] text-neutral-500">MASS</span>
                <div className="text-white font-black text-sm mt-0.5">4,800 TONS</div>
              </div>
              <div className="p-3 bg-black border-2 border-neutral-500">
                <span className="text-[9px] text-neutral-500">AGGREGATE</span>
                <div className="text-neutral-300 font-black text-sm mt-0.5">BASALT CONCRETE</div>
              </div>
              <div className="p-3 bg-black border-2 border-neutral-500">
                <span className="text-[9px] text-neutral-500">STABILITY</span>
                <div className="text-white font-black text-sm mt-0.5">ABSOLUTE</div>
              </div>
            </div>
          </div>

          {/* Right Column Stack */}
          <div className="lg:col-span-4 space-y-4">
            <div className="border-4 border-neutral-100 bg-black p-5 shadow-[8px_8px_0px_#282828] space-y-2">
              <h3 className="text-xs font-black uppercase text-neutral-400">SLAB GEOMETRY</h3>
              <p className="text-xs text-neutral-300 font-sans">
                Form follows raw mass. No ornamental trims or soft transitions.
              </p>
            </div>

            <div className="border-4 border-neutral-500 bg-[#161616] p-5 space-y-3">
              <div className="text-xs font-black text-neutral-400">STRUCTURAL MANIFEST</div>
              <ul className="text-xs space-y-1.5 text-neutral-400 font-sans">
                <li>• Exposed steel rebar coordinates</li>
                <li>• Uncalibrated layout tension</li>
                <li>• Pure monochromatic hierarchy</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="chaotic-brutalism" footerNote={"© 2026 BRUTAL.ARCH MONOLITH // ALL CONCRETE TECTONICS REGISTERED"} />
    </div>
  );
};
