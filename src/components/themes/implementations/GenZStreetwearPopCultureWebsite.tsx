'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Flame, Zap, ShoppingBag, Sparkles, TrendingUp, Music } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface StreetDrop {
  id: string;
  name: string;
  category: string;
  price: string;
  hypeMeter: number;
  tags: string[];
  emoji: string;
  colorBorder: string;
}

const DROPS: StreetDrop[] = [
  {
    id: 'd1',
    name: 'Oversized Cyber-Acid Hoodie',
    category: 'Outerwear',
    price: '$88',
    hypeMeter: 98,
    tags: ['Heavyweight', 'BoxyCut', 'AcidWash'],
    emoji: '🧥⚡',
    colorBorder: 'border-lime-400',
  },
  {
    id: 'd2',
    name: 'Reflective Cargo Parachute Pants',
    category: 'Bottoms',
    price: '$110',
    hypeMeter: 94,
    tags: ['Waterproof', 'Y2K', 'Oversized'],
    emoji: '👖🪩',
    colorBorder: 'border-pink-500',
  },
  {
    id: 'd3',
    name: 'Chunky Platform Nebula Kicks',
    category: 'Footwear',
    price: '$165',
    hypeMeter: 99,
    tags: ['EVA Foam', 'VibramSole', 'Limited500'],
    emoji: '👟🔥',
    colorBorder: 'border-cyan-400',
  },
];

export const GenZStreetwearPopCultureWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [drops, setDrops] = useState<StreetDrop[]>(DROPS);
  const [activeTab, setActiveTab] = useState<'All' | 'Outerwear' | 'Bottoms' | 'Footwear'>('All');
  const [hypePoints, setHypePoints] = useState(420);

  const filteredDrops =
    activeTab === 'All' ? drops : drops.filter(d => d.category === activeTab);

  return (
    <div className="relative min-h-screen bg-black text-white font-mono selection:bg-lime-400 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="youthful" isStandalone={isStandalone} />
      <div id="hero">
      {/* Streetwear Header */}
      <header className=" bg-black/90 backdrop-blur-md border-b-2 border-lime-400 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-lime-400 hover:bg-lime-300 text-black font-black text-xs transition-all uppercase"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🛹</span>
              <div>
                <h1 className="text-xl font-black tracking-widest text-lime-400 uppercase">
                  RAW NOISE / STREET
                </h1>
                <p className="text-[11px] text-stone-400 uppercase">Underground Drop Syndicate • Drop 08</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-stone-900 border border-lime-400 px-3 py-1.5 text-xs text-lime-300 font-bold">
              <Flame size={15} className="text-orange-500" />
              <span>{hypePoints} HYPE PTS</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Streetwear Drop Space */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Hero Drop Countdown */}
        <section className="bg-gradient-to-r from-stone-950 via-purple-950/30 to-stone-950 rounded-none p-8 md:p-12 border-2 border-lime-400 shadow-[8px_8px_0_#a3e635] relative overflow-hidden">
          <div className="space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 bg-lime-400 text-black px-3 py-1 font-black text-xs uppercase">
              <Flame size={14} /> SOLD OUT IN 47 SECONDS
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white leading-none">
              FUTURE ARCHIVE // DROP 08
            </h2>
            <p className="text-xs md:text-sm text-stone-300 font-sans leading-relaxed">
              Cyberpunk silhouettes meet analog rave aesthetics. Heavyweight loopback fleece, laser-cut utility pockets, and hyper-saturated neon dyes.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setHypePoints(h => h + 50)}
                className="px-6 py-3 bg-lime-400 hover:bg-lime-300 text-black font-black text-xs uppercase transition-all shadow-[4px_4px_0_#ffffff] active:translate-y-1"
              >
                ⚡ TAP TO BOOST HYPE (+50)
              </button>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <div className="flex gap-2">
            {(['All', 'Outerwear', 'Bottoms', 'Footwear'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-bold text-xs uppercase transition-all ${
                  activeTab === tab
                    ? 'bg-lime-400 text-black shadow-[2px_2px_0_#ffffff]'
                    : 'bg-stone-900 text-stone-400 hover:text-white border border-stone-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Drops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredDrops.map(drop => (
            <div
              key={drop.id}
              className={`bg-stone-950 p-6 border-2 ${drop.colorBorder} shadow-[6px_6px_0_#222222] flex flex-col justify-between space-y-4`}
            >
              <div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-stone-500 uppercase">{drop.category}</span>
                  <span className="text-lime-400 font-bold">{drop.hypeMeter}% HYPE</span>
                </div>
                <div className="text-6xl text-center py-6 select-none">{drop.emoji}</div>
                <h3 className="text-lg font-black uppercase text-white">{drop.name}</h3>
                <div className="flex flex-wrap gap-1 mt-2">
                  {drop.tags.map(t => (
                    <span key={t} className="text-[10px] bg-stone-900 text-stone-400 px-2 py-0.5 border border-stone-800">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-stone-800">
                <span className="text-lg font-black text-lime-400">{drop.price}</span>
                <button
                  onClick={() => setHypePoints(h => h + 20)}
                  className="px-4 py-2 bg-white text-black font-black text-xs uppercase hover:bg-lime-400 transition-colors"
                >
                  Cop Drop
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="youthful" footerNote={"Raw Noise Streetwear Syndicate • Worldwide Shipping • Theme: Youthful"} />
    </div>
  );
};
