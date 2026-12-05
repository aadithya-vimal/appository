'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Palmtree, Waves, Sun, Sparkles, Utensils, Heart, Calendar } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ResortVilla {
  name: string;
  lagoonLocation: string;
  sizeSqM: number;
  highlight: string;
  nightlyRate: string;
}

const VILLAS: ResortVilla[] = [
  { name: 'Sunset Ocean Overwater Pool Residence', lagoonLocation: 'Outer Lagoon Reef Edge', sizeSqM: 380, highlight: 'Private infinity plunge pool, glass-floor salon, direct coral reef staircase access', nightlyRate: '$2,400' },
  { name: 'Deluxe Turquoise Water Villa with Catamaran Hammock', lagoonLocation: 'East Atoll Sandbank', sizeSqM: 220, highlight: 'Over-water suspension sun loungers, outdoor rain shower, sunset champagne deck', nightlyRate: '$1,650' },
  { name: 'Beachfront Coconut Grove Garden Sanctuary', lagoonLocation: 'Private White Sand Island', sizeSqM: 290, highlight: 'Secluded tropical garden courtyard, private spa cabana, private beach cabana', nightlyRate: '$1,900' },
];

export const OverwaterBungalowTropicalResortWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedVilla, setSelectedVilla] = useState<ResortVilla>(VILLAS[0]);

  return (
    <div className="relative min-h-screen bg-[#07161c] text-slate-100 font-sans selection:bg-teal-400 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="resort" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className=" bg-[#0d222b]/95 backdrop-blur border-b border-teal-900/40 px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-950/80 hover:bg-teal-900 text-teal-300 text-xs font-semibold border border-teal-600/30 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-teal-400 to-cyan-500 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-teal-950/50">
                <Palmtree size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  VELAAR PRIVATE ISLAND RESORT & ATOLL SPA
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-700/50">
                    Noonu Atoll • Maldives
                  </span>
                </h1>
                <p className="text-[11px] text-teal-300/70">Overwater Lagoon Bungalows, Coral Reef Sanctuaries & Ayurvedic Wellness</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold transition-all shadow-md shadow-teal-950/50 flex items-center gap-1.5">
              <Calendar size={14} /> Check Island Availability
            </button>
          </div>
        </div>
      </header>

      {/* Main Luxury Resort View */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#0d2a35] via-[#091e26] to-[#06141a] border border-teal-500/30 rounded-2xl p-8 md:p-10 space-y-4 shadow-2xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-teal-300 bg-teal-950/80 px-3 py-1 rounded-full border border-teal-600/40">
              Unrivaled Indian Ocean Luxury
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
              Wake Above Crystal Lagoon Waters to the Rhythms of the Sea
            </h2>
            <p className="text-sm text-teal-100 leading-relaxed">
              Step from your private timber sun deck directly into crystal-clear turquoise lagoons teeming with manta rays, sea turtles, and vibrant coral gardens.
            </p>
          </div>
        </section>

        {/* Villa Collection */}
        <section className="space-y-4">
          <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
            <Waves size={18} className="text-teal-400" /> Overwater & Beachfront Villa Residences
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VILLAS.map((villa) => (
              <div
                key={villa.name}
                onClick={() => setSelectedVilla(villa)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  selectedVilla.name === villa.name
                    ? 'bg-teal-950/40 border-teal-400 text-white shadow-xl shadow-teal-950/40'
                    : 'bg-[#0a1b22] border-teal-900/40 text-slate-300 hover:border-teal-700/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-teal-400">
                    <span>{villa.sizeSqM} m²</span>
                    <span className="text-base font-bold text-white">{villa.nightlyRate}</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white mt-2 leading-snug">{villa.name}</h4>
                  <p className="text-xs text-teal-200/70 mt-1">{villa.lagoonLocation}</p>
                </div>

                <div className="pt-3 border-t border-teal-900/40 text-xs text-slate-300">
                  {villa.highlight}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="resort" />
    </div>
  );
};

export default OverwaterBungalowTropicalResortWebsite;
