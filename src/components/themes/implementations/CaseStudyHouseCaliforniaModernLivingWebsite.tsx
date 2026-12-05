"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sun, 
  Home, 
  Layers, 
  Sparkles, 
  Eye, 
  Compass, 
  Camera, 
  Maximize2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CaliforniaModernProps {
  isStandalone?: boolean;
}

export const CaseStudyHouseCaliforniaModernLivingWebsite: React.FC<CaliforniaModernProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedHouse, setSelectedHouse] = useState<"csh-22" | "csh-8" | "csh-21">("csh-22");

  return (
    <div className={`relative min-h-screen bg-[#faf8f5] text-[#211e1c] font-sans selection:bg-[#0077b6] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="california-modern" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className="border-b-2 border-[#211e1c] bg-[#faf8f5] px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#0077b6] text-white flex items-center justify-center font-bold">
              <Sun className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-black">
                CALIFORNIA MODERN // CASE STUDY HOUSE PROGRAM
              </h1>
              <p className="text-xs text-[#0077b6] font-mono font-bold">
                ARTS &amp; ARCHITECTURE &bull; PIERRE KOENIG &bull; LOS ANGELES (1945–1966)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-[#90e0ef] text-black font-bold uppercase rounded">
              HOLLYWOOD HILLS &bull; 24°C
            </span>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black leading-tight">
              CANTILEVERED GLASS, <br />
              <span className="text-[#0077b6]">HORIZON POOLS &amp; PACIFIC SUNSET.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4a433e] font-serif leading-relaxed">
              Commissioned by John Entenza’s Arts &amp; Architecture magazine to champion reproducible, low-cost residential modernism using prefabricated industrial steel and glass. The glass box floats above the glittering twilight grid of Los Angeles.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-2 border-[#211e1c] font-mono text-xs">
              <div className="bg-white p-4 border border-black shadow-[4px_4px_0px_#0077b6]">
                <span className="text-[#0077b6] font-bold block mb-1">INDOOR-OUTDOOR</span>
                <p className="text-neutral-700 font-sans">Sliding glass panels opening living rooms directly onto poolside terrazzo decks.</p>
              </div>
              <div className="bg-white p-4 border border-black shadow-[4px_4px_0px_#0096c7]">
                <span className="text-[#0096c7] font-bold block mb-1">STEEL FRAMING</span>
                <p className="text-neutral-700 font-sans">Standardized H-beams allowing 20-foot glass spans without central pillars.</p>
              </div>
              <div className="bg-white p-4 border border-black shadow-[4px_4px_0px_#03045e]">
                <span className="text-[#03045e] font-bold block mb-1">SHULMAN LENS</span>
                <p className="text-neutral-700 font-sans">Julius Shulman’s iconic dusk photography defining the California dream.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-2 border-black p-6 space-y-4 shadow-[6px_6px_0px_#0077b6]">
            <h3 className="font-mono text-xs font-bold uppercase border-b border-neutral-300 pb-2">
              CASE STUDY HOUSE COLLECTION
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["csh-22", "csh-8", "csh-21"] as const).map((house) => (
                <button
                  key={house}
                  onClick={() => setSelectedHouse(house)}
                  className={`w-full text-left p-3 rounded border transition-all ${
                    selectedHouse === house
                      ? "border-black bg-[#edf6f9] font-bold text-black"
                      : "border-neutral-300 text-neutral-600 hover:border-black"
                  }`}
                >
                  <span className="uppercase block font-bold text-[#0077b6]">
                    {house === "csh-22" ? "Stahl House (CSH #22, 1960)" : house === "csh-8" ? "Eames House (CSH #8, 1949)" : "Bailey House (CSH #21, 1958)"}
                  </span>
                  <span className="text-[11px] font-sans text-neutral-600">
                    {house === "csh-22" ? "Glass aerie overlooking Sunset Blvd" : house === "csh-8" ? "Meadow studio in Pacific Palisades" : "Pure pavilion surrounded by reflection ponds"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="california-modern" />
    </div>
  );
};

export default CaseStudyHouseCaliforniaModernLivingWebsite;
