'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Wine, Compass, Award, BookOpen, Clock, Globe, ShieldCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface GrandCruWine {
  estate: string;
  appellation: string;
  vintage: number;
  score: number;
  terroir: string;
  drinkingWindow: string;
  notes: string;
}

const GRAND_CRUS: GrandCruWine[] = [
  { estate: 'Domaine de la Romanée-Conti', appellation: 'Romanée-Conti Grand Cru, Vosne-Romanée', vintage: 2019, score: 99, terroir: 'Bajocian limestone with brown rendzina clay-loam scree', drinkingWindow: '2032 – 2065', notes: 'Ethereal rose petal, crushed violets, dried sous-bois, black tea, and crystalline mineral tension.' },
  { estate: 'Château Cheval Blanc', appellation: 'Saint-Émilion Premier Grand Cru Classé A', vintage: 2016, score: 100, terroir: 'Mosaic of fine gravel and blue clay over ancient iron pan', drinkingWindow: '2028 – 2060', notes: 'Spectacular balance of Cabernet Franc floral lift, silky blackcurrant, graphite, and seamless cashmere tannins.' },
  { estate: 'Weingut Klaus Peter Keller', appellation: 'G-Max Riesling Trocken, Rheinhessen', vintage: 2021, score: 98, terroir: 'Limestone bedrock with high active chalk content', drinkingWindow: '2026 – 2050', notes: 'Laser-like acidity, crushed wet slate, white peach, kaffir lime, and vibrating saline persistence.' },
];

export const GrandCruTerroirWineEditorialWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedWine, setSelectedWine] = useState<GrandCruWine>(GRAND_CRUS[0]);

  return (
    <div className="relative min-h-screen bg-[#100b0d] text-[#f4ebed] font-serif selection:bg-[#780016] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="wine-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Wine Review Header */}
      <header className=" bg-[#170e12]/95 backdrop-blur border-b border-[#3b1c26] px-8 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#24121a] hover:bg-[#331a26] text-[#e06b8b] text-xs font-semibold border border-[#4a2434] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#780016] flex items-center justify-center text-white font-bold">
                <Wine size={16} />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  TERROIR & VINTAGE • GRAND CRU WINE JOURNAL
                </h1>
                <p className="text-xs text-[#a6828c]">Independent Wine Criticism, Soil Chemistry & Cellar Longevity Curves</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-rose-300 bg-[#24121a] px-3 py-1 rounded border border-[#4a2434]">
              Vintage Retrospective: 2016 Bordeaux & 2019 Burgundy
            </span>
          </div>
        </div>
      </header>

      {/* Main Wine Layout */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#210c14] via-[#1a0a10] to-[#12070b] border border-[#3d1524] rounded-2xl p-8 md:p-12 space-y-4 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#3b1c26] pb-6">
            <div>
              <div className="text-xs uppercase font-sans tracking-widest text-[#e06b8b] font-bold">
                {selectedWine.appellation}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-1">
                {selectedWine.estate} {selectedWine.vintage}
              </h2>
              <div className="text-xs font-sans text-slate-400 mt-1">
                Terroir: <span className="text-rose-200">{selectedWine.terroir}</span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-3xl font-bold text-[#e06b8b] font-mono">{selectedWine.score} / 100</div>
              <div className="text-xs text-slate-400 font-sans">Cellar: {selectedWine.drinkingWindow}</div>
            </div>
          </div>

          <p className="text-sm font-sans text-[#d4bec5] leading-relaxed pt-2">
            &ldquo;{selectedWine.notes}&rdquo;
          </p>
        </section>

        {/* Vintage Reviews Grid */}
        <section className="space-y-4 font-sans">
          <h3 className="text-lg font-serif font-bold text-white">Grand Cru Cellar Reviews</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GRAND_CRUS.map((w) => (
              <div
                key={w.estate}
                onClick={() => setSelectedWine(w)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  selectedWine.estate === w.estate
                    ? 'bg-[#220d15] border-[#e06b8b] text-white shadow-xl'
                    : 'bg-[#140a0e] border-[#29131c] text-slate-300 hover:border-[#4d2334]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#e06b8b] font-mono font-bold">
                    <span>{w.vintage}</span>
                    <span className="text-base">{w.score} Pts</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white mt-2 leading-snug">{w.estate}</h4>
                  <p className="text-xs text-[#a6828c] mt-1 leading-snug">{w.appellation}</p>
                </div>

                <div className="pt-3 border-t border-[#29131c] text-xs text-rose-300 font-mono">
                  Drinking: {w.drinkingWindow}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="wine-editorial" />
    </div>
  );
};

export default GrandCruTerroirWineEditorialWebsite;
