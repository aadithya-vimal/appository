"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sun, 
  Moon, 
  Wind, 
  Compass, 
  Layers, 
  Sparkles, 
  RotateCw, 
  Feather,
  Eye
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface JapaneseZenProps {
  isStandalone?: boolean;
}

export const KaresansuiRockGardenJapaneseZenWebsite: React.FC<JapaneseZenProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [breathPhase, setBreathPhase] = useState<"Inhale (吸)" | "Hold (止)" | "Exhale (呼)">("Inhale (吸)");
  const [selectedRockArrangement, setSelectedRockArrangement] = useState<"ryoanji" | "daitokuji" | "kenninji">("ryoanji");

  return (
    <div className={`relative min-h-screen bg-[#ece8df] text-[#2c2824] font-serif selection:bg-[#4a423b] selection:text-[#ece8df] ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="japanese-zen" isStandalone={isStandalone} />
      <div id="hero">
      {/* Zen Header */}
      <header className="border-b border-[#d6cfc0] bg-[#ece8df]/90 backdrop-blur px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 block mb-1">
              [枯山水 // KARESANSUI DRY LANDSCAPE TEMPLE]
            </span>
            <h1 className="text-xl sm:text-2xl font-light tracking-wide uppercase text-[#1e1a17]">
              RYOAN-JI // ZEN MEDITATION SANCTUARY
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#dfd9cb] text-[#4a423b] font-bold">
              BREATH: {breathPhase}
            </span>
          </div>
        </div>
      </header>

      {/* Main Meditation Garden */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-light leading-tight text-[#1a1714]">
              Fifteen stones placed upon white gravel, <br />
              <span className="italic text-[#756a5c]">yet from any vantage point, only fourteen can be seen.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#473f37] leading-relaxed max-w-2xl font-serif">
              The raked white granite sand represents infinite ocean currents; the mossy basalt boulders represent unyielding mountain islands. Zen teaches that true completeness lies in embracing the uncompleted.
            </p>

            {/* Raked Gravel Simulation */}
            <div className="border border-[#cfc8b8] bg-[#f5f2eb] rounded-2xl p-8 relative overflow-hidden shadow-inner space-y-4">
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: `repeating-linear-gradient(0deg, #3d352e, #3d352e 1px, transparent 1px, transparent 16px)`
                }}
              />

              <div className="relative z-10 flex justify-around items-center py-6">
                {/* 3 Stone groups */}
                <div className="w-16 h-12 bg-[#524941] rounded-3xl border-2 border-[#3d3630] shadow-lg flex items-center justify-center text-white text-[10px] font-sans">
                  STONE I
                </div>
                <div className="w-24 h-16 bg-[#423b34] rounded-2xl border-2 border-[#2b2621] shadow-xl flex items-center justify-center text-white text-[10px] font-sans">
                  STONE II
                </div>
                <div className="w-14 h-10 bg-[#595047] rounded-3xl border-2 border-[#3d3630] shadow-lg flex items-center justify-center text-white text-[10px] font-sans">
                  STONE III
                </div>
              </div>

              <div className="relative z-10 text-center text-xs font-mono text-[#786d60]">
                RAKED RIPPLE PATTERN // SAMON (砂紋)
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border border-[#d6cfc0] p-6 space-y-4 shadow-sm">
            <h3 className="font-mono text-xs font-bold uppercase text-neutral-600 border-b border-[#ede7dc] pb-2">
              HISTORIC KYOTO ZEN GARDENS
            </h3>

            <div className="space-y-2 text-xs font-sans">
              {(["ryoanji", "daitokuji", "kenninji"] as const).map((garden) => (
                <button
                  key={garden}
                  onClick={() => setSelectedRockArrangement(garden)}
                  className={`w-full text-left p-3 rounded border transition-all ${
                    selectedRockArrangement === garden
                      ? "border-[#4a423b] bg-[#f5f2eb] font-bold text-black"
                      : "border-[#e8e2d5] text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span className="block font-mono text-[10px] uppercase text-neutral-500">
                    {garden === "ryoanji" ? "龍安寺 // RYOAN-JI (1450)" : garden === "daitokuji" ? "大徳寺 // DAITOKU-JI (1509)" : "建仁寺 // KENNIN-JI (1202)"}
                  </span>
                  <span className="font-serif text-sm">
                    {garden === "ryoanji" ? "Fifteen stones in sea of white gravel" : garden === "daitokuji" ? "Dry stone cascade and cranial rock" : "Circle, Triangle, Square fundamental forms"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="japanese-zen" />
    </div>
  );
};

export default KaresansuiRockGardenJapaneseZenWebsite;
