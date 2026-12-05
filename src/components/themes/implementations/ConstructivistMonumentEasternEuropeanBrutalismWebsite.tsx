"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Building2, 
  Layers, 
  Sparkles, 
  Compass, 
  Hammer, 
  Maximize2, 
  RotateCw,
  Flame
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface EasternBrutalismProps {
  isStandalone?: boolean;
}

export const ConstructivistMonumentEasternEuropeanBrutalismWebsite: React.FC<EasternBrutalismProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedMonolith, setSelectedMonolith] = useState<"genex" | "buzludzha" | "kadinjaca">("genex");

  return (
    <div className={`relative min-h-screen bg-[#1e2024] text-[#d4d8e0] font-sans selection:bg-[#e63946] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="brutalist-eastern-european" isStandalone={isStandalone} />
      <div id="hero">
      {/* Heavy Concrete Header */}
      <header className="border-b-4 border-[#3a3e47] bg-[#252830] px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#e63946] text-white flex items-center justify-center font-black">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-white font-mono">
                SPOMENIK // EASTERN EUROPEAN BRUTALISM
              </h1>
              <p className="text-xs text-[#959dae] font-mono">
                SOVIET MODERNISM &bull; RAW CONCRETE MONUMENTS (1960–1980)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-[#323642] border border-[#484e5c] text-white font-bold uppercase">
              REINFORCED AGGREGATE
            </span>
          </div>
        </div>
      </header>

      {/* Main Monumental Stage */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              RAW REINFORCED CONCRETE, <br />
              <span className="text-[#e63946]">COSMIC CONSTRUCTIVIST FORMS.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#a6b0c2] font-serif leading-relaxed">
              Eastern European brutalist monuments (Spomeniks) were carved across Yugoslavia and the socialist bloc as abstract, futuristic shrines to antifascist unity and cosmic human transcendence. Defying conventional gravity with radical cantilevers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-2 border-[#3a3e47] font-mono text-xs">
              <div className="bg-[#181a1f] p-4 border border-[#3a3e47] shadow-[4px_4px_0px_#e63946]">
                <span className="text-[#e63946] font-bold block mb-1 uppercase">BÉTON BRUT</span>
                <p className="text-neutral-400">Board-marked raw concrete retaining the rough grain of wooden formwork.</p>
              </div>
              <div className="bg-[#181a1f] p-4 border border-[#3a3e47] shadow-[4px_4px_0px_#ffffff]">
                <span className="text-white font-bold block mb-1 uppercase">COSMIC FLIGHT</span>
                <p className="text-neutral-400">Winged geometric obelisks celebrating space-age optimism.</p>
              </div>
              <div className="bg-[#181a1f] p-4 border border-[#3a3e47] shadow-[4px_4px_0px_#e63946]">
                <span className="text-[#e63946] font-bold block mb-1 uppercase">HERCULEAN SPAN</span>
                <p className="text-neutral-400">Colossal skybridge spans linking twin residential and commercial towers.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#252830] border-2 border-[#3a3e47] p-6 space-y-4 shadow-[6px_6px_0px_#000]">
            <h3 className="font-mono text-xs font-bold uppercase border-b border-[#3a3e47] pb-2 text-white">
              MONUMENTAL LANDMARKS
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["genex", "buzludzha", "kadinjaca"] as const).map((mon) => (
                <button
                  key={mon}
                  onClick={() => setSelectedMonolith(mon)}
                  className={`w-full text-left p-3 rounded border transition-all ${
                    selectedMonolith === mon
                      ? "border-[#e63946] bg-[#1a1c22] font-bold text-white shadow-md"
                      : "border-[#3a3e47] bg-[#2d313b] text-neutral-400 hover:border-neutral-200"
                  }`}
                >
                  <span className="uppercase block font-bold text-[#e63946]">
                    {mon === "genex" ? "Genex Tower (Belgrade, 1977)" : mon === "buzludzha" ? "Buzludzha Dome (Bulgaria, 1981)" : "Kadinjača Memorial (Serbia, 1979)"}
                  </span>
                  <span className="text-[11px] font-sans text-neutral-300">
                    {mon === "genex" ? "Twin 30-story towers connected by revolving restaurant" : mon === "buzludzha" ? "Saucer monument perched atop Balkan mountain peak" : "Pure white concrete monolith pyramid series"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="brutalist-eastern-european" />
    </div>
  );
};

export default ConstructivistMonumentEasternEuropeanBrutalismWebsite;
