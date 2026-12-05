'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sun, Compass, Home, Sparkles, ChevronRight } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FurnitureItem {
  id: string;
  name: string;
  designer: string;
  material: string;
  pastelHue: string;
  bgClass: string;
  price: string;
  tag: string;
}

const PASTEL_COLLECTION: FurnitureItem[] = [
  {
    id: 'f1',
    name: 'Lilac Cloud Lounge Chair',
    designer: 'Studio Klint (Copenhagen)',
    material: 'Bouclé Wool & Ash Wood',
    pastelHue: 'Lavender / Mist',
    bgClass: 'bg-purple-100/70 border-purple-200',
    price: '€890',
    tag: 'Seating',
  },
  {
    id: 'f2',
    name: 'Buttercup Modular Sideboard',
    designer: 'Elinor Aalto (Helsinki)',
    material: 'Lacquered Birch & Matte Brass',
    pastelHue: 'Butter Yellow',
    bgClass: 'bg-amber-100/70 border-amber-200',
    price: '€1,240',
    tag: 'Storage',
  },
  {
    id: 'f3',
    name: 'Sage Mint Dining Table',
    designer: 'Nordic Form (Stockholm)',
    material: 'Solid Oak & Linoleum Top',
    pastelHue: 'Pastel Sage',
    bgClass: 'bg-emerald-100/70 border-emerald-200',
    price: '€1,580',
    tag: 'Tables',
  },
  {
    id: 'f4',
    name: 'Powder Blue Pendant Lamp',
    designer: 'Olafur Lind (Reykjavik)',
    material: 'Spun Aluminium & Opal Glass',
    pastelHue: 'Powder Sky',
    bgClass: 'bg-sky-100/70 border-sky-200',
    price: '€340',
    tag: 'Lighting',
  },
];

export const NordicPastelLivingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [filterTag, setFilterTag] = useState<string>('All');

  const filteredItems =
    filterTag === 'All'
      ? PASTEL_COLLECTION
      : PASTEL_COLLECTION.filter(item => item.tag === filterTag);

  return (
    <div className="relative min-h-screen bg-stone-50 text-stone-800 font-sans selection:bg-purple-200 overflow-x-clip">
      <ThemeNavbar slug="pastel" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-stone-50/90 backdrop-blur-md border-b border-stone-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-200/60 hover:bg-stone-200 text-stone-700 font-medium text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-200 via-amber-100 to-sky-200 border border-stone-300 shadow-xs" />
              <div>
                <h1 className="text-base font-semibold text-stone-900 tracking-tight">VÄRLD PASTEL</h1>
                <p className="text-xs text-stone-500">Scandinavian Light & Soft Pigment Architecture</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-stone-600 font-medium">
            <span>Stockholm • Copenhagen • Oslo</span>
          </div>
        </div>
      </header>

      {/* Main Studio View */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Editorial Hero Banner */}
        <section className="bg-gradient-to-br from-purple-50 via-amber-50 to-sky-50 rounded-3xl p-8 md:p-14 border border-stone-200/80 shadow-xs space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 bg-purple-100/80 px-3 py-1 rounded-full w-fit">
            <Sparkles size={13} /> Autumn 2026 Nordic Collection
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-stone-900 leading-tight max-w-2xl">
            Gentle chalk hues and serene natural textures.
          </h2>
          <p className="text-sm text-stone-600 max-w-xl font-normal leading-relaxed">
            Form follows daylight. Our muted pastel spectrum harmonizes organic wood grains with low-saturation matte pigments to create tranquil living spaces.
          </p>
        </section>

        {/* Filter Pills */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-4">
          <div className="flex gap-2">
            {['All', 'Seating', 'Tables', 'Storage', 'Lighting'].map(tag => (
              <button
                key={tag}
                onClick={() => setFilterTag(tag)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filterTag === tag
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-200/70 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          <span className="text-xs text-stone-500">{filteredItems.length} pieces</span>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className={`rounded-3xl p-6 border ${item.bgClass} shadow-xs hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-600 bg-white/70 px-2.5 py-1 rounded-full">
                  {item.tag}
                </span>
                <h3 className="text-base font-semibold text-stone-900 mt-4">{item.name}</h3>
                <p className="text-xs text-stone-500 mt-1">{item.designer}</p>
                <div className="mt-4 pt-3 border-t border-stone-300/40 text-xs text-stone-600 space-y-1">
                  <p className="font-medium">Hue: {item.pastelHue}</p>
                  <p className="text-stone-500">{item.material}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-stone-300/40">
                <span className="text-base font-semibold text-stone-900">{item.price}</span>
                <span className="text-xs text-stone-700 font-medium flex items-center gap-1 hover:underline cursor-pointer">
                  Inquire <ChevronRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="pastel" footerNote={"Quiet craftsmanship & soft Scandinavian palettes • Theme: Pastel"} />
    </div>
  );
};
