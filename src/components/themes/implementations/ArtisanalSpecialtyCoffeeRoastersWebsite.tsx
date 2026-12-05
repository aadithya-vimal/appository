'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Coffee, Droplet, Flame, MapPin, Sparkles, Sliders, Scale } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SingleOriginBean {
  origin: string;
  region: string;
  altitudeM: string;
  process: string;
  tastingNotes: string;
  roastLevel: string;
}

const BEANS: SingleOriginBean[] = [
  { origin: 'Panama Hacienda La Esmeralda (Geisha)', region: 'Boquete, Chiriquí', altitudeM: '1,850m', process: 'Washed Extended Fermentation', tastingNotes: 'Jasmine blossom, bergamot, white peach, Meyer lemon acidity', roastLevel: 'Light Filter (Agtron 82)' },
  { origin: 'Ethiopia Yirgacheffe Chelchele', region: 'Gedeb District', altitudeM: '2,100m', process: 'Anaerobic Natural (72h)', tastingNotes: 'Wild blueberry, lavender honey, passionfruit, black tea finish', roastLevel: 'Light-Medium (Agtron 74)' },
  { origin: 'Colombia Huila Pink Bourbon', region: 'San Agustín', altitudeM: '1,920m', process: 'Thermal Shock Yeast Inoculation', tastingNotes: 'Pink guava, hibiscus flower, candied grapefruit, brown sugar', roastLevel: 'Light Filter (Agtron 80)' },
];

export const ArtisanalSpecialtyCoffeeRoastersWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedBean, setSelectedBean] = useState<SingleOriginBean>(BEANS[0]);
  const [waterGrams, setWaterGrams] = useState<number>(300);
  const ratio = 15;
  const coffeeDoseGrams = (waterGrams / ratio).toFixed(1);

  return (
    <div className="relative min-h-screen bg-[#120e0a] text-[#f0e6dc] font-sans selection:bg-amber-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="cafe" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#1a140f]/95 backdrop-blur border-b border-amber-900/30 px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#271e16] hover:bg-[#362a20] text-amber-400 text-xs font-semibold border border-amber-600/30 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-orange-600 flex items-center justify-center text-slate-950 font-bold shadow-lg">
                <Coffee size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  MONOLITH SPECIALTY COFFEE ROASTERS & LAB
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50">
                    SCA 90+ Points
                  </span>
                </h1>
                <p className="text-[11px] text-amber-200/70">Single-Origin Microlots, Loring Air Roasting & Precision Extraction</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-amber-400 bg-amber-950/60 px-3 py-1 rounded border border-amber-600/40">
              Roast Batch: № 884 (Today)
            </span>
          </div>
        </div>
      </header>

      {/* Main Coffee Studio */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Bean Tasting Card */}
          <div className="lg:col-span-8 bg-[#18120c] border border-amber-900/30 rounded-2xl p-8 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-mono px-3 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-700/50">
                {selectedBean.process}
              </span>
              <span className="font-mono text-xs text-amber-400">Altitude: {selectedBean.altitudeM}</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">
              {selectedBean.origin}
            </h2>
            <div className="text-xs text-slate-400 flex items-center gap-1">
              <MapPin size={13} className="text-amber-500" /> {selectedBean.region}
            </div>

            <div className="bg-[#120d09] p-4 rounded-xl border border-amber-950 space-y-1">
              <div className="text-xs uppercase font-mono text-amber-400 font-bold">Cup Flavor Descriptors</div>
              <div className="text-sm font-serif italic text-amber-100">{selectedBean.tastingNotes}</div>
            </div>

            {/* Interactive Brew Ratio Calculator */}
            <div className="pt-4 border-t border-amber-950 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-white">
                <span className="flex items-center gap-1.5">
                  <Scale size={14} className="text-amber-400" /> V60 Brew Recipe (1:{ratio} Ratio)
                </span>
                <span className="font-mono text-amber-300">Coffee: {coffeeDoseGrams}g | Water: {waterGrams}g</span>
              </div>

              <input
                type="range"
                min="150"
                max="600"
                step="25"
                value={waterGrams}
                onChange={(e) => setWaterGrams(parseInt(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          {/* Right Microlot List */}
          <div className="lg:col-span-4 bg-[#18120c] border border-amber-900/30 rounded-2xl p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Coffee size={16} className="text-amber-400" /> Seasonal Harvest Microlots
            </h3>

            <div className="space-y-3">
              {BEANS.map((b) => (
                <div
                  key={b.origin}
                  onClick={() => setSelectedBean(b)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedBean.origin === b.origin
                      ? 'bg-amber-950/50 border-amber-500 text-white shadow-md'
                      : 'bg-[#100c08] border-amber-950 text-slate-300 hover:border-amber-800'
                  }`}
                >
                  <div className="font-bold text-xs text-white leading-snug">{b.origin}</div>
                  <div className="text-[11px] text-amber-300/80 mt-1 font-mono">{b.process}</div>
                  <div className="text-[10px] text-slate-400 mt-1">{b.altitudeM} • {b.region}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="cafe" />
    </div>
  );
};

export default ArtisanalSpecialtyCoffeeRoastersWebsite;
