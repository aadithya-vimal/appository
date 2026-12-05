'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Mountain, Snowflake, Key, ShieldCheck, HeartHandshake, PhoneCall } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface LuxuryChalet {
  name: string;
  resortLocation: string;
  guestCapacity: string;
  squareMeters: number;
  perWeekRate: string;
  amenities: string;
}

const CHALETS: LuxuryChalet[] = [
  { name: 'Chalet L\'Étoile Blanche', resortLocation: 'Courchevel 1850 • French Alps', guestCapacity: '14 Guests (7 Suites)', squareMeters: 1100, perWeekRate: '€140,000 / week', amenities: 'Ski-in/ski-out directly on Bellecôte piste, private spa with 12m indoor stone pool, private cinema, dedicated Michelin-trained private chef & butler team' },
  { name: 'Chalet Zermatt Peak', resortLocation: 'Zermatt • Matterhorn Views', guestCapacity: '12 Guests (5 Suites)', squareMeters: 850, perWeekRate: 'CHF 115,000 / week', amenities: 'Direct uninterrupted Matterhorn floor-to-ceiling vistas, walk-in wine cellar, wellness hydrotherapy jacuzzi, private chauffeur' },
  { name: 'The Arlberg Sanctuary', resortLocation: 'Lech Zürs • Austria', guestCapacity: '10 Guests (5 Suites)', squareMeters: 780, perWeekRate: '€95,000 / week', amenities: 'Handcrafted Tyrolean timber architecture, outdoor heated infinity pool, private ski fitting salon, private helipad landing rights' },
];

export const PrivateEstateChaletSanctuaryWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedChalet, setSelectedChalet] = useState<LuxuryChalet>(CHALETS[0]);

  return (
    <div className="relative min-h-screen bg-[#0e0f12] text-[#eceff4] font-sans selection:bg-[#d8dee9] selection:text-black overflow-x-clip">
      <ThemeNavbar slug="luxury-hospitality" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className=" bg-[#16181d]/95 backdrop-blur border-b border-slate-800 px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900 font-bold shadow-lg">
                <Mountain size={18} />
              </div>
              <div>
                <h1 className="text-base font-serif font-bold tracking-tight text-white">
                  ULTIMA PRIVATE ALPINE CHALET ESTATES
                </h1>
                <p className="text-xs text-slate-400">Exclusive Super-Prime Alpine Residences & Private Staffed Retreats</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button className="px-4 py-2 rounded-lg bg-white hover:bg-slate-200 text-slate-950 font-bold transition-colors shadow-sm">
              Inquire Residency
            </button>
          </div>
        </div>
      </header>

      {/* Main Chalet View */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#1e222b] via-[#161920] to-[#0e1014] border border-slate-800 rounded-2xl p-8 md:p-12 space-y-4 shadow-2xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-slate-300 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700 inline-block font-bold">
              {selectedChalet.resortLocation}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white leading-tight">
              {selectedChalet.name}
            </h2>
            <div className="text-xs text-slate-400 flex items-center gap-4">
              <span>{selectedChalet.guestCapacity}</span>
              <span>•</span>
              <span>{selectedChalet.squareMeters} m² Living Space</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed pt-2">
              {selectedChalet.amenities}
            </p>
            <div className="pt-2 font-mono text-2xl font-bold text-white">
              {selectedChalet.perWeekRate}
            </div>
          </div>
        </section>

        {/* Chalets Collection */}
        <section className="space-y-4">
          <h3 className="text-lg font-serif font-bold text-white">The Alpine Winter Portfolio</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CHALETS.map((chalet) => (
              <div
                key={chalet.name}
                onClick={() => setSelectedChalet(chalet)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  selectedChalet.name === chalet.name
                    ? 'bg-[#1b1f28] border-white text-white shadow-xl'
                    : 'bg-[#121418] border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>{chalet.squareMeters} m²</span>
                    <span className="font-bold text-white">{chalet.perWeekRate}</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white mt-2 leading-snug">{chalet.name}</h4>
                  <p className="text-xs text-slate-400 mt-1">{chalet.resortLocation}</p>
                </div>

                <div className="pt-3 border-t border-slate-800 text-xs font-semibold text-slate-200">
                  {selectedChalet.name === chalet.name ? '✓ Viewing Specifications' : 'Explore Chalet ➔'}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="luxury-hospitality" />
    </div>
  );
};

export default PrivateEstateChaletSanctuaryWebsite;
