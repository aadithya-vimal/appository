'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sprout, Sun, Droplets, CheckCircle2, ShieldCheck, ShoppingCart, Calendar, Heart } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface HarvestProduce {
  name: string;
  variety: string;
  farmPlot: string;
  soilCondition: string;
  harvestDate: string;
  pricePerLb: string;
}

const PRODUCE_BOX: HarvestProduce[] = [
  { name: 'Heirloom Rainbow Chard & Cavolo Nero', variety: 'Brassica oleracea acephala', farmPlot: 'Field Plot 4 (Bio-Intensive Mound)', soilCondition: 'Living Soil Microbiome • Worm Castings Compost', harvestDate: 'Harvested This Morning', pricePerLb: '$4.25 / bunch' },
  { name: 'Brandywine & Cherokee Purple Tomatoes', variety: 'Solanum lycopersicum Heirloom', farmPlot: 'Polytunnel Solar Bed 2', soilCondition: 'Compost Tea Inoculated • Zero Synthetic Sprays', harvestDate: 'Vine-Ripened Today', pricePerLb: '$5.50 / lb' },
  { name: 'Biodynamic French Breakfast Radishes', variety: 'Raphanus sativus var. radicula', farmPlot: 'East Terrace Root Guild', soilCondition: 'Demeter Certified BD-500 Horn Manure Enriched', harvestDate: 'Pulled 06:00 AM', pricePerLb: '$3.50 / bunch' },
];

export const BiodynamicOrganicMarketWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#f7f9f4] text-slate-800 font-sans selection:bg-emerald-200 overflow-x-clip">
      <ThemeNavbar slug="organic-food" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-emerald-900/10 px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold border border-emerald-200 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center text-white font-bold">
                <Sprout size={18} />
              </div>
              <div>
                <h1 className="text-base font-serif font-bold tracking-tight text-emerald-950">
                  GAIA BIODYNAMIC FARM & ORGANIC HARVEST CSA
                </h1>
                <p className="text-xs text-emerald-800/70">Demeter-Certified Regenerative Agriculture & Living Soil Guilds</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
              100% Pesticide & Glyphosate Free
            </span>
          </div>
        </div>
      </header>

      {/* Main Harvest Grid */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-900 text-white rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-white/20 border border-white/30 inline-block font-bold">
              Weekly Seasonal CSA Farm Box
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">
              Regenerating Soil Biology, Nourishing Communities
            </h2>
            <p className="text-sm text-emerald-100 leading-relaxed font-sans">
              Cultivated in harmony with cosmic lunar cycles and enriched with indigenous mycorrhizal fungi, our heirloom crops deliver unmatched phytonutrient density and pure earthy vitality.
            </p>
          </div>
        </section>

        {/* Harvest List */}
        <section className="space-y-4">
          <h3 className="text-xl font-serif font-bold text-emerald-950">Current Week&apos;s Fresh Field Harvest</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCE_BOX.map((p) => (
              <div
                key={p.name}
                className="bg-white rounded-2xl border border-emerald-900/10 hover:border-emerald-500/40 p-6 space-y-4 transition-all shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-emerald-800 font-semibold">
                    <span>{p.farmPlot}</span>
                    <span className="font-bold text-emerald-950 text-sm font-mono">{p.pricePerLb}</span>
                  </div>

                  <h4 className="text-lg font-serif font-bold text-slate-900 leading-snug">{p.name}</h4>
                  <div className="text-[11px] text-slate-500 italic">{p.variety}</div>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">{p.soilCondition}</p>
                </div>

                <div className="pt-3 border-t border-emerald-50 text-xs text-emerald-800 flex items-center justify-between font-semibold">
                  <span className="flex items-center gap-1"><Sun size={13} className="text-amber-500" /> {p.harvestDate}</span>
                  <span className="text-emerald-700">Add to CSA Box +</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="organic-food" />
    </div>
  );
};

export default BiodynamicOrganicMarketWebsite;
