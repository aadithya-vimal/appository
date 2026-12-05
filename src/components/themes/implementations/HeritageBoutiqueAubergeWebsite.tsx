'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sun, Flower2, Sparkles, Coffee, Calendar, Bed, Heart } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AubergeMasSuite {
  name: string;
  view: string;
  features: string;
  nightlyRate: string;
}

const SUITES: AubergeMasSuite[] = [
  { name: 'La Bastide des Lavandes', view: 'Panoramic Lavender Valley & Luberon Mountains', features: 'Ancient dry-stone walls, private terrace with Roman soaking tub, wood-burning fireplace', nightlyRate: '€640' },
  { name: 'Le Mas des Oliviers', view: 'Centuries-Old Olive Grove & Cypress Alley', features: 'Limestone vaulted salon, terracotta flagstone floors, private heated plunge pool', nightlyRate: '€520' },
  { name: 'Le Pigeonnier Panoramique', view: '360° Sunset Horizon over Gordes', features: 'Spiral stone staircase, rooftop observatory lounge, artisanal herbal tea salon', nightlyRate: '€580' },
];

export const HeritageBoutiqueAubergeWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#fcf9f2] text-slate-800 font-serif selection:bg-purple-200 overflow-x-clip">
      <ThemeNavbar slug="hospitality-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-amber-900/10 px-8 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#f4eee4] hover:bg-[#eae1d3] text-amber-950 text-xs font-semibold border border-[#ded3c1] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8c6b96] flex items-center justify-center text-white font-bold">
                <Flower2 size={16} />
              </div>
              <div>
                <h1 className="text-base font-serif font-bold tracking-tight text-slate-900">
                  AUBERGE DE LA SOURCE • PROVENÇAL COUNTRY RETREAT
                </h1>
                <p className="text-xs text-slate-500">Luberon Natural Park • Historic 17th Century Stone Mas</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-purple-900 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
              Thermal Spring Wellness Sanctuary
            </span>
          </div>
        </div>
      </header>

      {/* Main Auberge View */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#694d75] via-[#5b4066] to-[#422c4a] text-white rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-sans tracking-widest px-3 py-1 rounded-full bg-white/20 border border-white/30 inline-block font-bold">
              The Art of Provençal Serenity
            </span>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              A Haven of Golden Sunlight, Cicadas & Fragrant Lavender Fields
            </h2>
            <p className="text-sm text-purple-100 leading-relaxed font-sans">
              Nestled in the sun-drenched hills of Gordes, our secluded stone auberge invites guests to unwind beside natural thermal springs, savor olive oil pressed on-site, and sleep under ancient timber beams.
            </p>
          </div>
        </section>

        {/* Suites Grid */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Historic Mas Suites</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            {SUITES.map((suite) => (
              <div
                key={suite.name}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#8c6b96]/60 p-6 space-y-4 transition-all shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#8c6b96] font-semibold">
                    <span>Luberon Valley</span>
                    <span className="font-bold text-slate-900 text-sm font-mono">{suite.nightlyRate} / Night</span>
                  </div>

                  <h4 className="text-lg font-serif font-bold text-slate-900 leading-snug">{suite.name}</h4>
                  <div className="text-[11px] text-slate-500 italic">{suite.view}</div>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">{suite.features}</p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-purple-900 font-semibold flex items-center justify-between">
                  <span>Breakfast Included</span>
                  <span className="hover:underline cursor-pointer">Reserve Suite ➔</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="hospitality-2" />
    </div>
  );
};

export default HeritageBoutiqueAubergeWebsite;
