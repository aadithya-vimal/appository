"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Grid, 
  Layers, 
  Sparkles, 
  Compass, 
  Palette, 
  RotateCw, 
  Scissors,
  Check
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DutchModernismProps {
  isStandalone?: boolean;
}

export const DeStijlTotalDesignDutchModernismWebsite: React.FC<DutchModernismProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedMovement, setSelectedMovement] = useState<"de-stijl" | "total-design" | "gridnik">("de-stijl");

  return (
    <div className={`relative min-h-screen bg-[#ffffff] text-[#111111] font-sans selection:bg-[#ffee00] selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="dutch-modernism" isStandalone={isStandalone} />
      <div id="hero">
      {/* Heavy De Stijl Top Banner */}
      <header className="border-b-4 border-black bg-white px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#0044ff] text-white flex items-center justify-center font-black">
              <Grid className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-tight text-black font-mono">
                DE STIJL // DUTCH TOTAL DESIGN
              </h1>
              <p className="text-xs text-neutral-600 font-mono font-bold">
                RIETVELD &bull; MONDRIAN (1917) &bull; WIM CROUWEL (1963)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="w-4 h-4 bg-[#ff0000] inline-block border border-black" />
            <span className="w-4 h-4 bg-[#ffee00] inline-block border border-black" />
            <span className="w-4 h-4 bg-[#0044ff] inline-block border border-black" />
            <span className="font-bold ml-1 uppercase">PRIMARY STRICT</span>
          </div>
        </div>
      </header>

      {/* Main Mondrian & Total Design Grid Viewport */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-black leading-none">
              NEO-PLASTICISM: <br />
              <span className="text-[#ff0000]">PRIMARY COLOR</span> &amp; <br />
              <span className="text-[#0044ff]">PERPENDICULAR EQUILIBRIUM.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#333333] font-serif leading-relaxed">
              Reducing painting, architecture, and typography to their absolute universal fundamentals: horizontal and vertical black lines, primary red, yellow, and blue, and non-colors white, grey, and black.
            </p>

            {/* Geometric Block Showcase */}
            <div className="border-4 border-black grid grid-cols-12 aspect-[16/9] w-full shadow-[8px_8px_0px_#000]">
              <div className="col-span-4 bg-[#ff0000] border-r-4 border-b-4 border-black p-4 flex items-end">
                <span className="font-mono text-xs font-black text-white">RED // 100%</span>
              </div>
              <div className="col-span-8 bg-white border-b-4 border-black p-4 flex flex-col justify-between">
                <span className="font-mono text-xs text-neutral-500 font-bold">THEO VAN DOESBURG</span>
                <span className="font-black text-xl uppercase">UNIVERSAL HARMONY</span>
              </div>
              <div className="col-span-7 bg-white border-r-4 border-black p-4">
                <span className="font-mono text-xs text-neutral-600">ZERO ORNAMENTATION</span>
              </div>
              <div className="col-span-3 bg-[#ffee00] border-r-4 border-black p-4 flex items-end">
                <span className="font-mono text-xs font-black text-black">YELLOW</span>
              </div>
              <div className="col-span-2 bg-[#0044ff] p-4 flex items-end">
                <span className="font-mono text-xs font-black text-white">BLUE</span>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-4 border-black p-6 space-y-4 shadow-[6px_6px_0px_#ff0000] font-mono text-xs">
            <h3 className="font-black uppercase text-black border-b-2 border-black pb-2">
              DUTCH MODERNIST CANON
            </h3>

            <div className="space-y-2">
              {(["de-stijl", "total-design", "gridnik"] as const).map((mov) => (
                <button
                  key={mov}
                  onClick={() => setSelectedMovement(mov)}
                  className={`w-full text-left p-3 border-2 transition-all ${
                    selectedMovement === mov
                      ? "border-black bg-black text-white font-bold"
                      : "border-neutral-300 bg-white hover:border-black"
                  }`}
                >
                  <span className="uppercase block font-bold">
                    {mov === "de-stijl" ? "De Stijl (Leiden, 1917)" : mov === "total-design" ? "Total Design (Amsterdam, 1963)" : "Gridnik // Wim Crouwel (1974)"}
                  </span>
                  <span className="text-[11px] font-sans opacity-80">
                    {mov === "de-stijl" ? "Rietveld Schroeder House & primary color planes" : mov === "total-design" ? "Pioneering Dutch corporate identity & postage stamps" : "Computer-matrix typographic alphabet on 45° grid"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="dutch-modernism" />
    </div>
  );
};

export default DeStijlTotalDesignDutchModernismWebsite;
