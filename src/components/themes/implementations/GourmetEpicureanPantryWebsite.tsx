'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Award, ShieldCheck, MapPin, Package, Star, ShoppingBag } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface GourmetDelicacy {
  name: string;
  origin: string;
  certification: string;
  aging: string;
  price: string;
  tastingNotes: string;
}

const DELICACIES: GourmetDelicacy[] = [
  { name: 'Aceto Balsamico Tradizionale di Modena DOP', origin: 'Modena, Emilia-Romagna, Italy', certification: 'DOP Extra Vecchio Gold Capsule', aging: '25 Years in Juniper & Oak Barrels', price: '$240 / 100ml', tastingNotes: 'Dense syrupy viscosity, deep dark fig, prune, aged wood tannins with balanced sweet acidity.' },
  { name: 'Jamón Ibérico de Bellota 100% Pata Negra', origin: 'Jabugo, Huelva, Spain', certification: 'Denominación de Origen Protegida', aging: '48 Months Natural Cellar Cure', price: '$380 / Hand-Carved 500g', tastingNotes: 'Intense marbling of oleic acid fat, melting texture, deep nutty acorn aroma.' },
  { name: 'Fresh White Winter Truffles (Tuber magnatum)', origin: 'Alba, Piedmont, Italy', certification: 'Certified Foraged Daily', aging: 'Fresh Harvest (48h Express)', price: '$4,200 / kg', tastingNotes: 'Intoxicating pungent aroma of wild garlic, aged musk, and damp autumn earth.' },
];

export const GourmetEpicureanPantryWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedItem, setSelectedItem] = useState<GourmetDelicacy>(DELICACIES[0]);

  return (
    <div className="relative min-h-screen bg-[#0c0a08] text-[#f4eee6] font-serif selection:bg-[#d4af37] selection:text-black overflow-x-clip">
      <ThemeNavbar slug="gourmet" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Gold Ribbon */}
      <header className=" bg-[#16120e]/95 backdrop-blur border-b border-[#30261c] px-8 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#241c14] hover:bg-[#33271c] text-[#d4af37] text-xs font-semibold border border-[#453423] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center text-black font-bold">
                ★
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  MAISON DU GASTRONOME • RARE EPICUREAN PANTRY
                </h1>
                <p className="text-xs text-[#9e8f7e]">Purveyors of Protected Designation Origin (DOP/AOC) Gastronomy</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-[#d4af37] bg-[#241c14] px-3 py-1 rounded-full border border-[#453423]">
              Private Reserve Vault № 4
            </span>
          </div>
        </div>
      </header>

      {/* Main Delicacies Showcase */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#1f1812] via-[#17120d] to-[#0f0c08] border border-[#3b2e20] rounded-2xl p-8 md:p-12 space-y-4 shadow-2xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-sans tracking-widest text-[#d4af37] bg-[#2e2317] px-3 py-1 rounded-full border border-[#4a3926] inline-block font-bold">
              {selectedItem.certification}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
              {selectedItem.name}
            </h2>
            <div className="text-xs font-sans text-slate-400 flex items-center gap-1">
              <MapPin size={13} className="text-[#d4af37]" /> {selectedItem.origin} • <span>Aging: {selectedItem.aging}</span>
            </div>
            <p className="text-sm font-sans text-[#c4b5a4] leading-relaxed pt-2">
              {selectedItem.tastingNotes}
            </p>
            <div className="pt-2 font-mono text-xl font-bold text-[#d4af37]">
              {selectedItem.price}
            </div>
          </div>
        </section>

        {/* Catalog Grid */}
        <section className="space-y-4 font-sans">
          <h3 className="text-lg font-serif font-bold text-white">Curated Delicacies & Rare Provisions</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELICACIES.map((item) => (
              <div
                key={item.name}
                onClick={() => setSelectedItem(item)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                  selectedItem.name === item.name
                    ? 'bg-[#1c1610] border-[#d4af37] text-white shadow-xl'
                    : 'bg-[#120f0c] border-[#292017] text-slate-300 hover:border-[#423425]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#d4af37] font-bold">
                    <span>{item.aging}</span>
                    <span className="font-mono text-sm">{item.price}</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white mt-2 leading-snug">{item.name}</h4>
                  <p className="text-xs text-[#8f8070] mt-1">{item.origin}</p>
                </div>

                <div className="pt-3 border-t border-[#292017] text-xs font-semibold text-[#d4af37]">
                  {selectedItem.name === item.name ? '✓ Viewing Tasting Dossier' : 'Inspect Provenance ➔'}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="gourmet" />
    </div>
  );
};

export default GourmetEpicureanPantryWebsite;
