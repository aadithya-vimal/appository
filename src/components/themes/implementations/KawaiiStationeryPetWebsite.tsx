'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Heart, Sparkles, Star, ShoppingBag, Gift, Wand2, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface KawaiiItem {
  id: string;
  name: string;
  jpName: string;
  emoji: string;
  price: string;
  category: string;
  bgLight: string;
  badge: string;
}

const ITEMS: KawaiiItem[] = [
  {
    id: 'k1',
    name: 'Boba Bear Gel Pen Set',
    jpName: 'タピオカくまボールペン',
    emoji: '🐻🧋',
    price: '$6.50',
    category: 'Pens',
    bgLight: 'bg-pink-100 border-pink-300',
    badge: 'Popular',
  },
  {
    id: 'k2',
    name: 'Shiba Inu Sticky Notes',
    jpName: '柴犬ふせんメモ',
    emoji: '🐕📄',
    price: '$4.20',
    category: 'Paper',
    bgLight: 'bg-amber-100 border-amber-300',
    badge: 'Restocked',
  },
  {
    id: 'k3',
    name: 'Cloud Kitten Washi Tape',
    jpName: '雲ねこマスキングテープ',
    emoji: '🐱☁️',
    price: '$3.80',
    category: 'Tapes',
    bgLight: 'bg-sky-100 border-sky-300',
    badge: 'Limited',
  },
  {
    id: 'k4',
    name: 'Strawberry Bunny Journal',
    jpName: 'いちごうさぎ手帳',
    emoji: '🐰🍓',
    price: '$12.00',
    category: 'Notebooks',
    bgLight: 'bg-rose-100 border-rose-300',
    badge: 'Best Seller',
  },
];

export const KawaiiStationeryPetWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [petMood, setPetMood] = useState<'happy' | 'sleepy' | 'sparkle'>('happy');
  const [cartCount, setCartCount] = useState(2);
  const [petPats, setPetPats] = useState(18);

  return (
    <div className="relative min-h-screen bg-pink-50/60 text-slate-800 font-sans selection:bg-pink-200 overflow-x-clip">
      <ThemeNavbar slug="cute" isStandalone={isStandalone} />
      <div id="hero">
      {/* Kawaii Cute Header */}
      <header className=" bg-white/90 backdrop-blur-md border-b-2 border-pink-200 px-6 py-3 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Themes
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-2xl animate-bounce">🎀</span>
              <div>
                <h1 className="text-lg font-black text-pink-600 tracking-tight flex items-center gap-1.5">
                  Mimi & Poko <span className="text-[10px] bg-pink-200 text-pink-800 px-2 py-0.5 rounded-full font-bold">かわいい雑貨</span>
                </h1>
                <p className="text-[11px] text-pink-400 font-medium">Japanese Pastel Stationery & Tiny Companions</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPetPats(p => p + 1)}
              className="px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200 flex items-center gap-1 active:scale-95 transition-transform"
            >
              <Heart size={14} className="fill-rose-400 text-rose-400" />
              <span>{petPats} Pats</span>
            </button>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-500 text-white text-xs font-bold shadow-xs">
              <ShoppingBag size={14} />
              <span>{cartCount} items</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Sweet Hero Card */}
        <section className="bg-gradient-to-r from-pink-200 via-rose-100 to-purple-200 rounded-3xl p-8 border-2 border-pink-300 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3 text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-pink-600 text-xs font-extrabold shadow-xs">
                <Sparkles size={14} className="text-pink-500" /> Soft & Cute Happiness Delivered
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-pink-950 leading-tight">
                Tiny joys to make your desk super adorable! ✨
              </h2>
              <p className="text-xs md:text-sm text-pink-800 font-medium max-w-md">
                Handpicked pastels, gentle squishies, and smiling companions straight from Tokyo's creative paper districts.
              </p>
            </div>

            {/* Interactive Desktop Mascot */}
            <div className="bg-white/90 rounded-2xl p-5 border-2 border-pink-300 shadow-md text-center space-y-3 w-full sm:min-w-[200px]">
              <p className="text-xs font-bold text-pink-500 uppercase tracking-wider">Your Desk Pal</p>
              <div
                onClick={() => {
                  setPetMood(m => (m === 'happy' ? 'sparkle' : m === 'sparkle' ? 'sleepy' : 'happy'));
                  setPetPats(p => p + 1);
                }}
                className="text-5xl cursor-pointer select-none transition-transform hover:scale-125 duration-200"
              >
                {petMood === 'happy' && '🐰'}
                {petMood === 'sparkle' && '🌟🐰🌟'}
                {petMood === 'sleepy' && '😴🐰💤'}
              </div>
              <p className="text-xs font-bold text-pink-800">
                {petMood === 'happy' && 'Usagi is so cheerful!'}
                {petMood === 'sparkle' && 'Super Sparkle Magic!'}
                {petMood === 'sleepy' && 'Zzz taking a cozy nap...'}
              </p>
              <button
                onClick={() => setPetMood(m => (m === 'happy' ? 'sparkle' : m === 'sparkle' ? 'sleepy' : 'happy'))}
                className="text-[11px] font-bold text-pink-600 bg-pink-100 hover:bg-pink-200 px-2.5 py-1 rounded-full flex items-center justify-center gap-1 mx-auto"
              >
                <RefreshCw size={10} /> Poke Usagi
              </button>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-pink-900 flex items-center gap-2">
              <span>🌸</span> Featured Kawaii Stationery
            </h3>
            <span className="text-xs text-pink-500 font-bold">New weekly arrivals!</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ITEMS.map(item => (
              <div
                key={item.id}
                className={`rounded-2xl p-5 border-2 ${item.bgLight} shadow-xs hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wide bg-white/80 px-2 py-0.5 rounded-full text-slate-700">
                      {item.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{item.jpName}</span>
                  </div>
                  <div className="text-4xl text-center py-4">{item.emoji}</div>
                  <h4 className="text-sm font-black text-slate-800 mt-2">{item.name}</h4>
                  <p className="text-xs text-slate-500 font-semibold">{item.category}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-pink-200 flex items-center justify-between">
                  <span className="text-sm font-black text-pink-700">{item.price}</span>
                  <button
                    onClick={() => setCartCount(c => c + 1)}
                    className="px-3 py-1.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-black text-xs shadow-xs transition-colors flex items-center gap-1"
                  >
                    <Gift size={12} /> Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Sweet Footer */}
      </div>
      <ThemeEcosystemSuite slug="cute" footerNote={"💖 Made with love & sweetness for all pastel dreamers. Mimi & Poko Kawaii Lab • Theme: Cute"} />
    </div>
  );
};
