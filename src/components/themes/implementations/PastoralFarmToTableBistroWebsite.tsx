'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Utensils, MapPin, Compass, Sun, Flame, Trees, Heart } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FarmOriginDish {
  dish: string;
  growerPartner: string;
  growerDistanceMiles: number;
  ingredients: string;
  ciderPairing: string;
}

const FARM_MENU: FarmOriginDish[] = [
  { dish: 'Wood-Fired Heritage Berkshire Pork Chop', growerPartner: 'Willow Creek Pastoral Swine Farm', growerDistanceMiles: 6.4, ingredients: 'Charred orchard apple butter, fermented mustard greens, crispy sage', ciderPairing: 'Estate Dry Russet Apple Cider (Vintage 2024)' },
  { dish: 'Pan-Roasted Wild Brook Trout', growerPartner: 'Clearwater Spring Hatchery & Streams', growerDistanceMiles: 9.8, ingredients: 'Brown butter hazelnut emulsion, baby leeks, watercress puree', ciderPairing: 'Wild Fermented Perry (Heritage Pear)' },
  { dish: 'Salt-Baked Red Beets & Farmstead Chèvre', growerPartner: 'Meadowlark Dairy Goat Guild', growerDistanceMiles: 4.2, ingredients: 'Candied walnuts, pickled mustard seeds, cold-pressed sunflower oil', ciderPairing: 'Oak Barrel Aged Farmhouse Scrumpy' },
];

export const PastoralFarmToTableBistroWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#14120e] text-[#f2ece2] font-serif selection:bg-[#785938] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="farm-to-table" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className=" bg-[#1c1813]/95 backdrop-blur border-b border-[#3b3124] px-8 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#292219] hover:bg-[#382f23] text-[#d4af37] text-xs font-semibold border border-[#4a3e2e] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#785938] flex items-center justify-center text-white font-bold">
                <Trees size={16} />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-[#f5ede2]">
                  THE BARN AT BLACKSTONE MEADOWS • FARM TO TABLE
                </h1>
                <p className="text-xs text-[#a69884]">Zero-Kilometer Hyper-Local Kitchen & Agrarian Estate Dining</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-[#d4af37] bg-[#292219] px-3 py-1 rounded border border-[#4a3e2e]">
              Max Sourcing Radius: 15 Miles
            </span>
          </div>
        </div>
      </header>

      {/* Main Estate Blackboard Menu */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#211b13] via-[#1a160f] to-[#120f0a] border border-[#3b3124] rounded-2xl p-8 md:p-12 space-y-4 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-sans tracking-widest text-[#d4af37] bg-[#2d2419] px-3 py-1 rounded-full border border-[#4d3f2c] inline-block font-bold">
              Daily Blackboard Harvest Menu
            </span>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#f5ede2]">
              Cooked over Hardwood Embers, Sourced from Our Neighboring Fields
            </h2>
            <p className="text-sm text-[#baa995] leading-relaxed font-sans">
              Our menu changes daily depending on morning greenhouse harvests, seasonal orchard yields, and pastured livestock availability from our trusted grower guild.
            </p>
          </div>
        </section>

        {/* Menu Grid */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-[#f5ede2]">Tonight&apos;s Hearth Specialties</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            {FARM_MENU.map((m) => (
              <div
                key={m.dish}
                className="bg-[#18140f] rounded-2xl border border-[#30271c] hover:border-[#d4af37]/60 p-6 space-y-4 transition-all shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#d4af37]">
                    <span className="flex items-center gap-1 font-semibold">
                      <MapPin size={13} /> {m.growerPartner}
                    </span>
                    <span className="font-mono">{m.growerDistanceMiles} mi</span>
                  </div>

                  <h4 className="text-lg font-serif font-bold text-white leading-snug">{m.dish}</h4>
                  <p className="text-xs text-[#a69884] leading-relaxed">{m.ingredients}</p>
                </div>

                <div className="pt-3 border-t border-[#292015] text-xs text-[#c4b39d] italic font-serif">
                  🍎 Pairing: {m.ciderPairing}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="farm-to-table" />
    </div>
  );
};

export default PastoralFarmToTableBistroWebsite;
