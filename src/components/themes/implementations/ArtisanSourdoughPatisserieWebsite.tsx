'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Cake, Clock, Flame, Sparkles, Check, ShoppingBag, Wheat } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BakedGood {
  name: string;
  category: string;
  flourOrigin: string;
  fermentationTime: string;
  freshPullTime: string;
  price: string;
}

const BAKE_MENU: BakedGood[] = [
  { name: 'Country Sourdough Bâtard (80% Hydration)', category: 'Artisan Hearth Bread', flourOrigin: 'Stone-Ground Heirloom Red Fife & Rouge de Bordeaux', fermentationTime: '36 Hours Wild Ferment', freshPullTime: '06:30 Daily', price: '$9.50' },
  { name: 'Normandy Butter Pain au Chocolat (27 Layers)', category: 'Viennoiserie', flourOrigin: 'French T55 Flour & Isigny Sainte-Mère Butter', fermentationTime: '24 Hours Laminated', freshPullTime: '07:15 & 14:00', price: '$5.75' },
  { name: 'Bordeaux Cannelé with Dark Rum & Tahitian Vanilla', category: 'Pastry', flourOrigin: 'Beeswax Copper Mold Baked', fermentationTime: '48 Hours Batter Rest', freshPullTime: '08:00 Daily', price: '$4.50' },
];

export const ArtisanSourdoughPatisserieWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#faf6f0] text-slate-800 font-serif selection:bg-amber-200 overflow-x-clip">
      <ThemeNavbar slug="bakery" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Bakery Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-amber-900/20 px-8 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold border border-amber-200 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-700 flex items-center justify-center text-white font-bold">
                <Wheat size={18} />
              </div>
              <div>
                <h1 className="text-base font-serif font-bold tracking-tight text-amber-950">
                  MAISON DU LEVAIN • ARTISANAL BOULANGERIE & PÂTISSERIE
                </h1>
                <p className="text-xs text-amber-800/70">100% Wild Sourdough Fermentation & Heritage French Viennoiserie</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
              Morning Oven Pull: Active Now
            </span>
          </div>
        </div>
      </header>

      {/* Main Bread Menu */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 text-white rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-sans uppercase tracking-widest px-3 py-1 rounded-full bg-white/20 border border-white/30 inline-block font-bold">
              36-Hour Natural Cold Fermentation
            </span>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Flour, Spring Water, Sea Salt & Heritage Wild Microflora
            </h2>
            <p className="text-sm text-amber-100 leading-relaxed font-sans">
              Every loaf is hand-shaped, naturally leavened with our 8-year-old sourdough starter, and baked on volcanic stone hearths for blistered caramelized crusts and open custardy crumb.
            </p>
          </div>
        </section>

        {/* Baked Goods Grid */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-amber-950">Today&apos;s Fresh Hearth Bakes</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            {BAKE_MENU.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-xl border border-amber-200/80 hover:border-amber-400 p-6 space-y-4 transition-all shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-amber-800 font-semibold">
                    <span>{item.category}</span>
                    <span className="text-base font-bold text-amber-950 font-mono">{item.price}</span>
                  </div>

                  <h4 className="text-lg font-serif font-bold text-slate-900 leading-snug">{item.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.flourOrigin}</p>
                </div>

                <div className="pt-3 border-t border-amber-100 text-xs text-amber-800 flex items-center justify-between">
                  <span>⏱ Ferment: {item.fermentationTime}</span>
                  <span className="font-bold">Oven: {item.freshPullTime}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="bakery" />
    </div>
  );
};

export default ArtisanSourdoughPatisserieWebsite;
