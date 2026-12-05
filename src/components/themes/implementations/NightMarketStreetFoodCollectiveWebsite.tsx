'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Flame, Sparkles, MapPin, Star, Utensils, Zap } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface StreetStall {
  stallNo: string;
  name: string;
  city: string;
  signatureDish: string;
  heatLevel: 'Mild' | 'Medium Spicy' | 'Inferno (3 Thai Chilis)';
  price: string;
}

const STALLS: StreetStall[] = [
  { stallNo: 'STALL-04', name: 'Yaowarat Wok Masters', city: 'Bangkok Chinatown, Thailand', signatureDish: 'Charred Crab Meat Kuay Teow with Crispy Pork Lard & Wok Hei', heatLevel: 'Medium Spicy', price: '120 THB ($3.50)' },
  { stallNo: 'STALL-12', name: 'Shilin Golden Bao & Dumplings', city: 'Taipei Night Market, Taiwan', signatureDish: 'Pan-Fried Sheng Jian Bao with Explosive Scalding Broth', heatLevel: 'Mild', price: '80 TWD ($2.50)' },
  { stallNo: 'STALL-29', name: 'Taquería El Pastor de la Noche', city: 'Mexico City Centro, Mexico', signatureDish: 'Al Pastor Spit-Roasted Pork with Charred Pineapple & Salsa Verde', heatLevel: 'Inferno (3 Thai Chilis)', price: '35 MXN ($1.80)' },
];

export const NightMarketStreetFoodCollectiveWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedStall, setSelectedStall] = useState<StreetStall>(STALLS[0]);

  return (
    <div className="relative min-h-screen bg-[#080709] text-slate-100 font-sans selection:bg-yellow-400 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="street-food" isStandalone={isStandalone} />
      <div id="hero">
      {/* Neon Header */}
      <header className=" bg-[#120f17]/95 backdrop-blur border-b border-purple-900/40 px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-yellow-400 text-xs font-semibold border border-yellow-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-yellow-400 to-rose-500 flex items-center justify-center text-black font-black text-lg shadow-lg">
                🔥
              </div>
              <div>
                <h1 className="text-sm font-black tracking-wider text-yellow-400 uppercase">
                  NEON NIGHT MARKET • GLOBAL STREET FOOD COLLECTIVE
                </h1>
                <p className="text-[11px] text-purple-300/70">Wok Hei Mastery, Sizzling Grills & Authentic Street Hawkers</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-yellow-400 bg-yellow-950/60 px-3 py-1 rounded border border-yellow-600/40 font-bold flex items-center gap-1.5">
              <Flame size={13} className="text-rose-500 animate-pulse" /> 18 Hawkers Sizzling Now
            </span>
          </div>
        </div>
      </header>

      {/* Main Street Food View */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#200c24] via-[#15091a] to-[#0d0611] border-2 border-yellow-500/30 rounded-2xl p-8 space-y-4 shadow-2xl">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono uppercase text-black font-black bg-yellow-400 px-3 py-0.5 rounded">
                {selectedStall.stallNo}
              </span>
              <span className="text-xs text-rose-400 font-bold">{selectedStall.city}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
              {selectedStall.signatureDish}
            </h2>
            <div className="text-xs font-mono text-yellow-300">
              Vendor: <strong className="text-white text-sm">{selectedStall.name}</strong> • Spice Rating: <span className="text-rose-400 font-bold">{selectedStall.heatLevel}</span>
            </div>
            <div className="pt-2 font-mono text-2xl font-black text-yellow-400">
              {selectedStall.price}
            </div>
          </div>
        </section>

        {/* Hawkers Grid */}
        <section className="space-y-4">
          <h3 className="text-base font-bold text-white uppercase tracking-wider">Live Hawker Stalls</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STALLS.map((stall) => (
              <div
                key={stall.stallNo}
                onClick={() => setSelectedStall(stall)}
                className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  selectedStall.stallNo === stall.stallNo
                    ? 'bg-[#1e0d22] border-yellow-400 text-white shadow-xl shadow-yellow-950/40'
                    : 'bg-[#100914] border-purple-950 text-slate-300 hover:border-purple-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-yellow-400">
                    <span>{stall.stallNo}</span>
                    <span>{stall.price}</span>
                  </div>
                  <h4 className="text-base font-bold text-white mt-2 leading-snug">{stall.signatureDish}</h4>
                  <p className="text-xs text-purple-300/70 mt-1">{stall.name} • {stall.city}</p>
                </div>

                <div className="pt-3 border-t border-purple-950 text-xs font-mono text-rose-400 font-bold">
                  {stall.heatLevel}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="street-food" />
    </div>
  );
};

export default NightMarketStreetFoodCollectiveWebsite;
