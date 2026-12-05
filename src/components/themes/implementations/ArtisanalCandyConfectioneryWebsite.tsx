'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Heart, ShoppingBag, Plus, Award } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ConfectionItem {
  id: string;
  name: string;
  flavor: string;
  sugarProfile: string;
  price: string;
  colorBg: string;
  colorBorder: string;
  emoji: string;
  badge?: string;
}

const SWEETS: ConfectionItem[] = [
  {
    id: 'c1',
    name: 'Sour Rainbow Ribbon Swirl',
    flavor: 'Wild Strawberry & Citron',
    sugarProfile: 'Tart / Crystalline Sugar Coat',
    price: '$7.50',
    colorBg: 'from-pink-400/20 to-yellow-300/20',
    colorBorder: 'border-pink-400',
    emoji: '🍭',
    badge: 'Award Winner',
  },
  {
    id: 'c2',
    name: 'Handmade Gummy Botanicals',
    flavor: 'Lavender, Lychee & Elderflower',
    sugarProfile: 'Soft Pectin / Natural Fruit Puree',
    price: '$9.00',
    colorBg: 'from-purple-400/20 to-pink-300/20',
    colorBorder: 'border-purple-400',
    emoji: '🍬',
    badge: 'Vegan Gelatin',
  },
  {
    id: 'c3',
    name: 'Crushed Peppermint Rock Candy',
    flavor: 'Spearmint & Alpine Birch',
    sugarProfile: 'Hard Gloss / Slow-Boiled Cane Sugar',
    price: '$6.00',
    colorBg: 'from-emerald-400/20 to-teal-300/20',
    colorBorder: 'border-emerald-400',
    emoji: '🍡',
  },
  {
    id: 'c4',
    name: 'Sparkling Champagne Bonbons',
    flavor: 'White Grape & Madagascar Vanilla',
    sugarProfile: 'Gloss Shell / Fizzy Sherbet Core',
    price: '$14.00',
    colorBg: 'from-amber-400/20 to-rose-300/20',
    colorBorder: 'border-amber-400',
    emoji: '🍫',
    badge: 'Holiday Batch',
  },
];

export const ArtisanalCandyConfectioneryWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [basket, setBasket] = useState<Record<string, number>>({});

  const addToBasket = (id: string) => {
    setBasket(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const totalItems = Object.values(basket).reduce((a, b) => a + b, 0);

  return (
    <div className="relative min-h-screen bg-pink-50/50 text-slate-800 font-sans selection:bg-pink-300 overflow-x-clip">
      <ThemeNavbar slug="candy" isStandalone={isStandalone} />
      <div id="hero">
      {/* Confectionery Header */}
      <header className=" bg-white/90 backdrop-blur-md border-b-2 border-pink-200 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-800 font-bold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Themes
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🍬</span>
              <div>
                <h1 className="text-xl font-black text-pink-600 tracking-tight flex items-center gap-2">
                  SUCRE & FIZZ
                </h1>
                <p className="text-xs text-pink-400 font-medium">Small-Batch Copper Kettle Candymaking</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500 text-white font-bold text-xs shadow-md">
              <ShoppingBag size={14} />
              <span>{totalItems} in Bag</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Candy Boutique */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Candy Banner */}
        <section className="bg-gradient-to-r from-pink-300 via-rose-200 to-amber-200 rounded-3xl p-8 md:p-12 border-3 border-pink-400 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-pink-600 font-black text-xs shadow-sm">
              <Sparkles size={14} className="text-pink-500" /> Boiled to 310°F Hard Crack Perfection
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-pink-950 leading-tight">
              Glossy, sweet & delightfully tactile confections.
            </h2>
            <p className="text-sm md:text-base text-pink-900 font-medium leading-relaxed">
              Crafted in vintage copper cauldrons with real botanicals, citric shimmer, and hand-pulled ribbon satin.
            </p>
          </div>
        </section>

        {/* Sweets Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-pink-900 flex items-center gap-2">
              <span>🍭</span> Kettle Batch Confections
            </h3>
            <span className="text-xs text-pink-500 font-bold">Shipped fresh in sealed apothecary glass</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SWEETS.map(item => (
              <div
                key={item.id}
                className={`bg-white rounded-3xl p-6 border-2 ${item.colorBorder} shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4 relative overflow-hidden`}
              >
                {item.badge && (
                  <span className="absolute top-4 right-4 text-[10px] font-black uppercase tracking-wider bg-pink-100 text-pink-800 px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}

                <div>
                  <div className="text-5xl text-center py-4">{item.emoji}</div>
                  <h4 className="text-base font-black text-slate-900 mt-2">{item.name}</h4>
                  <p className="text-xs font-bold text-pink-600 mt-0.5">{item.flavor}</p>
                  <p className="text-xs text-slate-500 mt-2">{item.sugarProfile}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-base font-black text-slate-900">{item.price}</span>
                  <button
                    onClick={() => addToBasket(item.id)}
                    className="px-3 py-1.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-black text-xs shadow-sm transition-colors flex items-center gap-1 active:scale-95"
                  >
                    <Plus size={14} /> Add ({basket[item.id] || 0})
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Craft Highlights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border-2 border-pink-200 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center text-xl">
              🍯
            </div>
            <h4 className="text-base font-black text-slate-900">Real Cane Sugar</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Zero high fructose corn syrup. Pure unrefined cane molasses and real fruit pectin.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border-2 border-pink-200 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl">
              ✨
            </div>
            <h4 className="text-base font-black text-slate-900">Hand-Pulled Satin</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Aerated by hand on granite tables to produce silky crystalline crunch and glassy iridescence.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border-2 border-pink-200 shadow-sm space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-xl">
              🌿
            </div>
            <h4 className="text-base font-black text-slate-900">Botanical Inks</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Colored naturally with beet extract, spirulina, turmeric root, and gardenia flowers.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="candy" footerNote={"Sweet moments handcrafted with care • Theme: Candy"} />
    </div>
  );
};
