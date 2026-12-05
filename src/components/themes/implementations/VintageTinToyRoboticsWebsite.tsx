'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Cog, Disc, Award, Play, RotateCw, Wrench } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TinToy {
  id: string;
  name: string;
  year: string;
  origin: string;
  mechanism: string;
  imageEmoji: string;
  rarity: 'Common' | 'Rare' | 'Museum Grade';
  woundCount: number;
}

const TOYS: TinToy[] = [
  {
    id: 'tt1',
    name: 'Sparking Atomic Robot',
    year: '1954',
    origin: 'Tokyo, Japan (Yonezawa)',
    mechanism: 'Clockwork Flint & Flywheel',
    imageEmoji: '🤖⚡',
    rarity: 'Museum Grade',
    woundCount: 4,
  },
  {
    id: 'tt2',
    name: 'Lunar Flying Saucer X-7',
    year: '1961',
    origin: 'Nuremberg, Germany (Schuco)',
    mechanism: 'Friction Gyro & Bump-and-Go',
    imageEmoji: '🛸🪐',
    rarity: 'Rare',
    woundCount: 6,
  },
  {
    id: 'tt3',
    name: 'Pecking Rooster Automaton',
    year: '1938',
    origin: 'Ohio, USA (Marx Toys)',
    mechanism: 'Key-Wind Spring Balance',
    imageEmoji: '🐓🌽',
    rarity: 'Common',
    woundCount: 2,
  },
];

export const VintageTinToyRoboticsWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [toys, setToys] = useState<TinToy[]>(TOYS);
  const [mainSpringEnergy, setMainSpringEnergy] = useState(65);
  const [activeToyIndex, setActiveToyIndex] = useState(0);

  const windToy = (index: number) => {
    setToys(prev =>
      prev.map((t, i) => (i === index ? { ...t, woundCount: t.woundCount + 1 } : t))
    );
    setMainSpringEnergy(e => Math.min(100, e + 15));
  };

  const selectedToy = toys[activeToyIndex];

  return (
    <div className="relative min-h-screen bg-stone-900 text-stone-200 font-mono selection:bg-amber-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="toy" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-stone-950/90 backdrop-blur-md border-b-2 border-amber-600/40 px-6 py-4 shadow-xl">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-400 font-bold text-xs border border-amber-500/30 transition-colors"
            >
              <ArrowLeft size={14} /> CATALOGUE
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚙️</span>
              <div>
                <h1 className="text-lg font-black text-amber-500 tracking-wider flex items-center gap-2">
                  LITHOGRAPH TIN TOY ARCHIVE
                </h1>
                <p className="text-[11px] text-stone-400">Mid-Century Mechanical Automatons & Lithographed Tinplate</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-stone-800 px-3 py-1.5 rounded-lg border border-amber-500/30 text-xs">
              <Cog size={16} className="text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>SPRING ENERGY: {mainSpringEnergy}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Hero Spotlight */}
        <section className="bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950/40 rounded-2xl p-8 border-2 border-amber-600/50 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 bg-amber-950/60 px-3 py-1 rounded border border-amber-600/40">
                <Wrench size={14} /> CLOCKWORK MASTERPIECE
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                {selectedToy.name}
              </h2>
              <div className={`grid gap-3 text-xs pt-2 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
                <div className="bg-stone-800/80 p-3 rounded border border-stone-700">
                  <span className="text-stone-400 block text-[10px]">PRODUCTION YEAR</span>
                  <span className="text-amber-400 font-bold text-sm">{selectedToy.year}</span>
                </div>
                <div className="bg-stone-800/80 p-3 rounded border border-stone-700">
                  <span className="text-stone-400 block text-[10px]">MANUFACTURER</span>
                  <span className="text-amber-400 font-bold text-sm">{selectedToy.origin}</span>
                </div>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed font-sans">
                {selectedToy.mechanism}. Stamped from 0.3mm tinplate sheets with multi-pass offset lithography inks cured under kiln heat.
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => windToy(activeToyIndex)}
                  className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs transition-all flex items-center gap-2 shadow-lg active:scale-95"
                >
                  <RotateCw size={14} /> WIND CLOCKWORK KEY ({selectedToy.woundCount})
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-8 bg-stone-950/80 rounded-xl border border-amber-500/20 text-center">
              <div className="text-7xl mb-4 hover:scale-110 transition-transform cursor-pointer">
                {selectedToy.imageEmoji}
              </div>
              <span className="text-xs text-amber-400 font-bold bg-amber-950/80 px-3 py-1 rounded-full border border-amber-500/30">
                {selectedToy.rarity}
              </span>
            </div>
          </div>
        </section>

        {/* Collection Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
              <Disc size={18} /> REGISTERED EXHIBITS
            </h3>
            <span className="text-xs text-stone-400">Select an item to inspect</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {toys.map((toy, idx) => (
              <div
                key={toy.id}
                onClick={() => setActiveToyIndex(idx)}
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                  activeToyIndex === idx
                    ? 'bg-stone-800 border-amber-500 shadow-lg shadow-amber-500/10'
                    : 'bg-stone-900/60 border-stone-800 hover:border-stone-700'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-3xl">{toy.imageEmoji}</span>
                  <span className="text-[10px] text-stone-400 bg-stone-800 px-2 py-0.5 rounded border border-stone-700">
                    {toy.year}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1">{toy.name}</h4>
                <p className="text-xs text-stone-400 mb-3">{toy.origin}</p>
                <div className="flex justify-between items-center text-[11px] border-t border-stone-800 pt-3 text-amber-400/80">
                  <span>Wound: {toy.woundCount}x</span>
                  <span>{toy.rarity}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="toy" footerNote={"Mechanical Automata & Tinplate Preservation Society • Theme: Toy"} />
    </div>
  );
};
