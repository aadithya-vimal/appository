'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Wine, Sparkles, Flame, Key, Lock, Eye, Compass } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CraftCocktail {
  name: string;
  abv: string;
  glassware: string;
  technique: string;
  flavorProfile: string;
  price: string;
}

const COCKTAILS: CraftCocktail[] = [
  { name: 'The Obsidian Smoke (Fat-Washed Islay)', abv: '32% ABV', glassware: 'Hand-Cut Crystal Rock Glass with 2-inch Clear Ice Sphere', technique: 'Brown Butter Washed Laphroaig 10, Pedro Ximénez Sherry, Bittersweet Cacao, Applewood Vapor', flavorProfile: 'Peat smoke, toasted hazelnut, dark dried plum, velvety richness', price: '$26' },
  { name: 'Clarified Milk Punch № 18', abv: '22% ABV', glassware: 'Baccarat Crystal Nick & Nora', technique: 'Whole Milk Washed Cognac, Green Chartreuse, Pineapple Oolong, Citrus Clarification', flavorProfile: 'Silky crystal clarity, alpine botanicals, tropical acidity, honeysuckle', price: '$24' },
  { name: 'Tokyo Midnight Highball', abv: '16% ABV', glassware: 'Ultra-Thin Kimura Glass Tumbler', technique: 'Nikka Coffey Grain Whisky, Compressed Yuzu Peel, Force-Carbonated Mineral Water', flavorProfile: 'Crisp effervescence, floral citrus zest, toasted oak grain, long dry finish', price: '$22' },
];

export const SpeakeasyMixologyCocktailLoungeWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedDrink, setSelectedDrink] = useState<CraftCocktail>(COCKTAILS[0]);

  return (
    <div className="relative min-h-screen bg-[#0a0709] text-[#f2e6eb] font-serif selection:bg-[#991b1b] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="bar-lounge" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#140e12]/95 backdrop-blur border-b border-[#3b1c2b] px-8 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#24131c] hover:bg-[#331c28] text-rose-400 text-xs font-semibold border border-[#4d253b] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#831843] flex items-center justify-center text-white font-bold">
                🍸
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-widest uppercase text-white">
                  THE VELVET CIPHER • UNDERGROUND SPEAKEASY
                </h1>
                <p className="text-[11px] text-[#a88295]">Subterranean Craft Mixology, Ice Alchemy & Rare Distillates</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-rose-400 bg-[#24131c] px-3 py-1 rounded border border-[#4d253b] flex items-center gap-1.5">
              <Lock size={13} /> Password: &ldquo;Nocturne&rdquo;
            </span>
          </div>
        </div>
      </header>

      {/* Main Cocktail Salon */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#24111d] via-[#1a0c14] to-[#0f070c] border border-[#471e33] rounded-2xl p-8 md:p-12 space-y-4 shadow-2xl">
          <div className="max-w-3xl space-y-3">
            <div className="text-xs uppercase font-sans tracking-widest text-rose-400 font-bold">
              Signature Alchemy Focus
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              {selectedDrink.name}
            </h2>
            <div className="text-xs font-sans text-rose-300 flex items-center gap-4">
              <span>{selectedDrink.abv}</span>
              <span>•</span>
              <span>{selectedDrink.glassware}</span>
            </div>
            <p className="text-sm font-sans text-[#cfb2c2] leading-relaxed pt-2">
              {selectedDrink.technique}
            </p>
            <div className="pt-2 font-mono text-xl font-bold text-rose-400">
              {selectedDrink.price}
            </div>
          </div>
        </section>

        {/* Cocktail Menu */}
        <section className="space-y-4 font-sans">
          <h3 className="text-lg font-serif font-bold text-white">The Mixology Anthology</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COCKTAILS.map((c) => (
              <div
                key={c.name}
                onClick={() => setSelectedDrink(c)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  selectedDrink.name === c.name
                    ? 'bg-[#220f1a] border-rose-500 text-white shadow-xl'
                    : 'bg-[#12090f] border-[#291320] text-slate-300 hover:border-[#4d253b]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-rose-400 font-mono font-bold">
                    <span>{c.abv}</span>
                    <span className="text-sm">{c.price}</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white mt-2 leading-snug">{c.name}</h4>
                  <p className="text-xs text-[#a88295] mt-2 leading-relaxed">{c.flavorProfile}</p>
                </div>

                <div className="pt-3 border-t border-[#291320] text-xs font-semibold text-rose-400">
                  {selectedDrink.name === c.name ? '✓ Selected Pour' : 'Inspect Ingredients ➔'}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="bar-lounge" />
    </div>
  );
};

export default SpeakeasyMixologyCocktailLoungeWebsite;
