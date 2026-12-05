'use client';

import React from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Compass, MapPin, Camera, Sun, Utensils, Calendar, Bookmark, Heart, Globe } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DestinationGuide {
  destination: string;
  region: string;
  bestSeason: string;
  curatorNote: string;
  highlight: string;
}

const DESTINATIONS: DestinationGuide[] = [
  { destination: 'Amalfi Coast & Positano Cliffs', region: 'Campania, Italy', bestSeason: 'May – June', curatorNote: 'Terraced lemon groves carved into vertical limestone precipices above the sapphire Tyrrhenian Sea.', highlight: 'Sentiero degli Dei (Path of the Gods) cliffside trek' },
  { destination: 'Kyoto Sagano Bamboo & Arashiyama', region: 'Kansai, Japan', bestSeason: 'November (Momiji Autumn)', curatorNote: 'Centuries-old Zen rock gardens, moss temples, and morning mist rising over the Oi River.', highlight: 'Private early-morning meditation at Tenryu-ji' },
  { destination: 'Torres del Paine Massif', region: 'Patagonia, Chile', bestSeason: 'December – February', curatorNote: 'Granite spires rising violently above turquoise glacial lakes and windswept pampas.', highlight: 'French Valley hanging glacier viewpoint' },
];

export const WanderlustTravelEditorialMagazineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-slate-800 font-sans selection:bg-amber-200 overflow-x-clip">
      <ThemeNavbar slug="travel-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Editorial Masthead */}
      <header className=" bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center text-white font-bold shadow-md shadow-amber-600/20">
                <Compass size={18} />
              </div>
              <div>
                <h1 className="text-base font-serif font-bold text-slate-900 tracking-tight">
                  WANDERLUST VOYAGER • EDITORIAL TRAVEL & CULTURES
                </h1>
                <p className="text-xs text-slate-500">Curated Journey Guides, Slow Travel & Regional Gastronomy</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Autumn 2026 Edition
            </span>
          </div>
        </div>
      </header>

      {/* Hero Travel Guide */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-10">
        <section className="bg-gradient-to-r from-amber-700 via-orange-800 to-amber-900 text-white rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-white/20 border border-white/30 text-white inline-flex items-center gap-1.5">
              <Camera size={13} /> Photojournalism Feature
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              The Timeless Solitude of Mediterranean Cliffside Sanctuaries
            </h2>
            <p className="text-sm text-amber-100 leading-relaxed">
              From the coastal mule trails of Campania to secluded Aegean coves, we explore the slow rhythm of coastal artisanal life and architectural harmony.
            </p>
          </div>
        </section>

        {/* Curated Guides Grid */}
        <section className="space-y-4">
          <h3 className="text-xl font-serif font-bold text-slate-900">
            Curator&apos;s Grand Itineraries
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DESTINATIONS.map((d) => (
              <div
                key={d.destination}
                className="bg-white rounded-xl border border-slate-200 hover:border-amber-400 p-6 space-y-4 transition-all shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 text-amber-700 font-semibold">
                      <MapPin size={13} /> {d.region}
                    </span>
                    <span>{d.bestSeason}</span>
                  </div>

                  <h4 className="text-lg font-serif font-bold text-slate-900 leading-snug">
                    {d.destination}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{d.curatorNote}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-2">
                  <div>
                    <strong className="text-slate-800">Must Experience:</strong> {d.highlight}
                  </div>
                  <button className="w-full py-2 rounded-lg bg-slate-50 hover:bg-amber-50 text-amber-800 font-semibold border border-slate-200 hover:border-amber-300 transition-colors">
                    Read 7-Day Field Dossier
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="travel-editorial" />
    </div>
  );
};

export default WanderlustTravelEditorialMagazineWebsite;
