"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Zap, 
  Sparkles, 
  Radio, 
  Layers, 
  Compass, 
  Flame, 
  Tv, 
  RotateCw,
  ShoppingBag
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TokyoDistrict {
  id: string;
  name: string;
  kanji: string;
  vibe: string;
  neonColors: string;
  voltageKVA: string;
}

interface TokyoNeonProps {
  isStandalone?: boolean;
}

export const AkihabaraShinjukuTokyoNeonCyberWebsite: React.FC<TokyoNeonProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>("DST-01");
  const [neonPulseIntensity, setNeonPulseIntensity] = useState<number>(85);

  const districts: TokyoDistrict[] = [
    {
      id: "DST-01",
      name: "SHINJUKU KABUKICHO",
      kanji: "新宿 歌舞伎町",
      vibe: "Nocturnal Cyberpunk Labyrinth & Neon Alleyways",
      neonColors: "Hot Magenta #ff007f & Electric Cyan #00f0ff",
      voltageKVA: "1,450 kVA Grid Draw"
    },
    {
      id: "DST-02",
      name: "AKIHABARA ELECTRIC TOWN",
      kanji: "秋葉原 電気街",
      vibe: "Mechatronics Components, Retro Arcades & Maid Cafes",
      neonColors: "Solar Yellow #ffe600 & Phosphor Green #00ff66",
      voltageKVA: "980 kVA Grid Draw"
    },
    {
      id: "DST-03",
      name: "SHIBUYA SCRAMBLE CROSSING",
      kanji: "渋谷 スクランブル",
      vibe: "Colossal Multi-Screen LED Video Wall Synchronization",
      neonColors: "Hyper Violet #8a2be2 & Pure White #ffffff",
      voltageKVA: "2,200 kVA Grid Draw"
    }
  ];

  const currentDistrict = districts.find((d) => d.id === selectedDistrictId) || districts[0];

  return (
    <div className={`min-h-screen bg-[#06000c] text-[#00f0ff] font-mono selection:bg-[#ff007f] selection:text-white relative overflow-x-clip ${isStandalone ? "" : "p-2"}`}>
      <ThemeNavbar slug="tokyo-neon" isStandalone={isStandalone} />
      <div id="hero">
      {/* Glow Header */}
      <header className="border-b border-[#330044] bg-[#0c0017]/90 backdrop-blur px-6 py-4 shadow-[0_0_20px_rgba(255,0,127,0.3)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#ff007f] text-black font-black flex items-center justify-center shadow-[0_0_15px_#ff007f]">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black uppercase tracking-widest text-white">
                TOKYO NEON // 東京 ネオン・サイバー
              </h1>
              <p className="text-[11px] text-[#ff007f]">
                SHINJUKU &bull; AKIHABARA &bull; SHIBUYA &bull; 100,000 LUMENS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded bg-[#200030] border border-[#ff007f] text-[#ff007f] font-bold">
              NEON GRID: ACTIVE
            </span>
          </div>
        </div>
      </header>

      {/* Main Neon Stage */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#0e001a] border-2 border-[#ff007f] rounded-2xl p-6 space-y-4 shadow-[0_0_30px_rgba(255,0,127,0.2)]">
            <div className="flex justify-between items-center text-xs border-b border-[#330044] pb-2">
              <span className="text-[#ffe600] font-bold">{currentDistrict.id} // {currentDistrict.kanji}</span>
              <span className="text-[#00f0ff]">{currentDistrict.voltageKVA}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight drop-shadow-[0_0_15px_#00f0ff]">
              {currentDistrict.name}
            </h2>

            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-sans">
              {currentDistrict.vibe}
            </p>

            <div className="p-4 bg-[#140026] border border-[#ff007f]/50 rounded-xl text-xs space-y-1">
              <span className="text-[#ffe600] font-bold uppercase block">CHROMATIC NEON SPECTRUM:</span>
              <p className="text-white">{currentDistrict.neonColors}</p>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#0e001a] border border-[#330044] rounded-2xl p-5 space-y-4 text-xs">
            <h3 className="font-bold uppercase text-white">
              NEON INTENSITY MODULATION
            </h3>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Luminous Pulse:</span>
                <span className="text-[#ff007f] font-bold">{neonPulseIntensity}%</span>
              </div>
              <input 
                type="range"
                min="20"
                max="100"
                value={neonPulseIntensity}
                onChange={(e) => setNeonPulseIntensity(parseInt(e.target.value))}
                className="w-full accent-[#ff007f] bg-[#220038]"
              />
            </div>
          </aside>
        </div>

        {/* Districts Matrix */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase text-neutral-400">
            TOKYO NEON DISTRICTS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {districts.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDistrictId(d.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  d.id === selectedDistrictId
                    ? "border-[#00f0ff] bg-[#160029] shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                    : "border-[#330044] bg-[#0c0017] hover:border-neutral-500"
                }`}
              >
                <div className="flex justify-between text-xs text-neutral-500 mb-1">
                  <span className="text-[#ff007f] font-bold">{d.id}</span>
                  <span className="text-[#ffe600]">{d.kanji}</span>
                </div>
                <h4 className="font-bold text-sm text-white uppercase mb-1">{d.name}</h4>
                <p className="text-xs text-neutral-400 truncate">{d.vibe}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="tokyo-neon" />
    </div>
  );
};

export default AkihabaraShinjukuTokyoNeonCyberWebsite;
