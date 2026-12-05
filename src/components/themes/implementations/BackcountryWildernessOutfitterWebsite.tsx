'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Tent, Compass, Scale, ShieldCheck, Droplet, Sun, Flame, Trees } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface GearItem {
  name: string;
  category: string;
  weightGrams: number;
  packed: boolean;
}

const BACKPACK_ITEMS: GearItem[] = [
  { name: 'DCF Dyneema 2-Person Ultralight Shelter', category: 'Shelter', weightGrams: 590, packed: true },
  { name: '900 FP Down Quilt (20°F / -6°C)', category: 'Sleep System', weightGrams: 640, packed: true },
  { name: 'Titanium 750ml Pot & Micro-Canister Stove', category: 'Cookware', weightGrams: 145, packed: true },
  { name: 'Hollow-Fiber Squeeze Water Filter (0.1 Micron)', category: 'Hydration', weightGrams: 85, packed: true },
  { name: 'First Aid, Splint & Satellite SOS Communicator', category: 'Safety & Nav', weightGrams: 210, packed: true },
];

export const BackcountryWildernessOutfitterWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [gear, setGear] = useState<GearItem[]>(BACKPACK_ITEMS);

  const totalBaseWeightGrams = gear.filter((g) => g.packed).reduce((acc, curr) => acc + curr.weightGrams, 0);
  const totalBaseWeightLbs = (totalBaseWeightGrams / 453.592).toFixed(2);

  return (
    <div className="relative min-h-screen bg-[#0b100c] text-slate-200 font-sans selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="outdoor" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#121914] border-b border-emerald-900/40 px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-emerald-950/50">
                <Trees size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  BACKCOUNTRY ULTRALIGHT OUTFITTER & GEAR LAB
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/50">
                    Sub-10lb Base Weight
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">Thru-Hiking Pack Weight Optimization & Wilderness Survival Gear</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <span className="bg-emerald-950 text-emerald-300 px-3 py-1 rounded border border-emerald-600/40 font-bold">
              Base Weight: {totalBaseWeightLbs} lbs ({totalBaseWeightGrams}g)
            </span>
          </div>
        </div>
      </header>

      {/* Main Gear Layout */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Base Weight Inspector */}
          <div className="lg:col-span-8 bg-[#101712] border border-emerald-900/30 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-emerald-950 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Scale size={16} className="text-emerald-400" /> Thru-Hike Pack Inventory
              </h3>
              <span className="text-emerald-400 font-mono">Ultralight Verified</span>
            </div>

            <div className="space-y-2.5">
              {gear.map((item) => (
                <div
                  key={item.name}
                  className="p-3.5 bg-[#0a0f0b] border border-emerald-950/80 rounded-xl flex items-center justify-between hover:border-emerald-700/50 transition-colors"
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-white">{item.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{item.category}</div>
                  </div>
                  <div className="text-right font-mono text-xs">
                    <div className="font-bold text-emerald-300">{item.weightGrams} g</div>
                    <div className="text-[10px] text-slate-500">{(item.weightGrams / 28.35).toFixed(1)} oz</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Leave No Trace Guide */}
          <div className="lg:col-span-4 bg-[#101712] border border-emerald-900/30 rounded-2xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" /> Leave No Trace (LNT) Directives
              </h4>
              <ul className="space-y-2 text-slate-300 text-[11px] leading-relaxed">
                <li>• Plan ahead and prepare for inclement weather</li>
                <li>• Travel and camp on durable surfaces &gt; 200ft from lakes</li>
                <li>• Dispose of waste properly in 6-inch catholes</li>
                <li>• Leave what you find; respect natural artifacts</li>
                <li>• Minimize campfire impacts; use canister stoves</li>
              </ul>
            </div>

            <div className="pt-3 border-t border-emerald-950 text-center font-mono text-[10px] text-emerald-400">
              Pacific Crest Trail • Continental Divide Trail Ready
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="outdoor" />
    </div>
  );
};

export default BackcountryWildernessOutfitterWebsite;
