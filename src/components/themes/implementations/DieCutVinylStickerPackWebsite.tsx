'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Scissors, ShoppingCart, Tag, Check } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface StickerItem {
  id: string;
  name: string;
  finish: 'Holographic' | 'Matte Vinyl' | 'Glitter' | 'Glow in Dark';
  size: string;
  price: string;
  emoji: string;
  accentColor: string;
}

const STICKERS: StickerItem[] = [
  {
    id: 'st1',
    name: 'Space Astronaut Kitty',
    finish: 'Holographic',
    size: '3.0" x 2.8"',
    price: '$4.00',
    emoji: '🐱‍🚀✨',
    accentColor: 'border-purple-400 bg-purple-50',
  },
  {
    id: 'st2',
    name: 'Retro 80s Cassette Boom',
    finish: 'Glitter',
    size: '3.5" x 2.2"',
    price: '$4.50',
    emoji: '📼🌈',
    accentColor: 'border-pink-400 bg-pink-50',
  },
  {
    id: 'st3',
    name: 'Cyberpunk Neon Ramen',
    finish: 'Matte Vinyl',
    size: '3.2" x 3.2"',
    price: '$3.75',
    emoji: '🍜⚡',
    accentColor: 'border-amber-400 bg-amber-50',
  },
  {
    id: 'st4',
    name: 'Bioluminescent Ghost Shroom',
    finish: 'Glow in Dark',
    size: '2.8" x 3.4"',
    price: '$5.00',
    emoji: '🍄👻',
    accentColor: 'border-emerald-400 bg-emerald-50',
  },
];

export const DieCutVinylStickerPackWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [cart, setCart] = useState<string[]>([]);
  const [activeCanvasStickers, setActiveCanvasStickers] = useState<{ id: string; emoji: string; x: number; y: number }[]>([
    { id: '1', emoji: '🐱‍🚀✨', x: 20, y: 30 },
    { id: '2', emoji: '📼🌈', x: 65, y: 40 },
  ]);

  const slapSticker = (emoji: string) => {
    const newS = {
      id: String(Date.now()),
      emoji,
      x: 10 + Math.floor(Math.random() * 75),
      y: 15 + Math.floor(Math.random() * 60),
    };
    setActiveCanvasStickers(prev => [...prev, newS]);
  };

  const toggleCart = (id: string) => {
    setCart(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="relative min-h-screen bg-slate-100 text-slate-900 font-sans selection:bg-yellow-300 overflow-x-clip">
      <ThemeNavbar slug="sticker" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/90 backdrop-blur-md border-b-2 border-slate-300 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-black text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🏷️</span>
              <div>
                <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                  STICKERBOMB LAB
                </h1>
                <p className="text-xs text-slate-500 font-semibold">Custom Die-Cut Vinyl & Holographic Decals</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-400 font-black text-xs text-slate-950 shadow-sm border border-yellow-500">
              <ShoppingCart size={14} />
              <span>{cart.length} Selected</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Studio */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Interactive Slap-It Laptop Canvas */}
        <section className="bg-slate-900 rounded-3xl p-8 border-4 border-slate-950 shadow-2xl relative min-h-[380px] overflow-hidden text-white">
          <div className="max-w-xl space-y-3 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400 text-slate-950 text-xs font-black">
              <Sparkles size={14} /> Interactive Laptop Decal Simulator
            </span>
            <h2 className="text-3xl md:text-4xl font-black">
              Slap custom stickers onto your digital rig!
            </h2>
            <p className="text-xs md:text-sm text-slate-300 font-medium">
              Click any sticker below to slap it on the surface. Waterproof UV laminate with 5-year outdoor durability.
            </p>
          </div>

          {/* Stickers Slapped on Laptop */}
          {activeCanvasStickers.map(s => (
            <div
              key={s.id}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              className="absolute text-5xl cursor-grab hover:scale-125 transition-transform duration-150 drop-shadow-[0_8px_8px_rgba(0,0,0,0.6)] select-none rotate-6"
            >
              {s.emoji}
            </div>
          ))}
        </section>

        {/* Sticker Pack Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Scissors size={20} className="text-rose-500" /> Die-Cut Sticker Catalog
            </h3>
            <span className="text-xs text-slate-500 font-bold">100% thick vinyl with easy-peel backing</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STICKERS.map(st => {
              const inCart = cart.includes(st.id);
              return (
                <div
                  key={st.id}
                  className={`rounded-3xl p-6 border-3 ${st.accentColor} shadow-md flex flex-col justify-between space-y-4`}
                >
                  <div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase tracking-wider bg-white px-2 py-0.5 rounded-md border border-slate-200">
                        {st.finish}
                      </span>
                      <span className="text-xs text-slate-500 font-bold">{st.size}</span>
                    </div>
                    <div
                      onClick={() => slapSticker(st.emoji)}
                      className="text-6xl text-center py-6 cursor-pointer hover:rotate-12 transition-transform select-none"
                    >
                      {st.emoji}
                    </div>
                    <h4 className="text-base font-black text-slate-900">{st.name}</h4>
                    <p className="text-xs text-slate-500 mt-1">Die-cut white border with heavy UV clear coat</p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-base font-black text-slate-900">{st.price}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => slapSticker(st.emoji)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-700"
                      >
                        Slap
                      </button>
                      <button
                        onClick={() => toggleCart(st.id)}
                        className={`p-2 rounded-xl font-bold text-xs transition-colors ${
                          inCart
                            ? 'bg-emerald-500 text-white'
                            : 'bg-yellow-400 hover:bg-yellow-300 text-slate-950'
                        }`}
                      >
                        {inCart ? <Check size={14} /> : <Tag size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="sticker" footerNote={"Stuck on style • Weatherproof & UV-resistant • Theme: Sticker"} />
    </div>
  );
};
