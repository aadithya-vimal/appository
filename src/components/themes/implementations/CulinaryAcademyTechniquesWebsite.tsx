'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, ChefHat, Award, BookOpen, Clock, Utensils, CheckCircle, ChevronRight } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ClassicalCut {
  name: string;
  frenchTerm: string;
  dimensions: string;
  commonUses: string;
}

const KNIFE_CUTS: ClassicalCut[] = [
  { name: 'Brunoise', frenchTerm: 'Brunoise Classique', dimensions: '2mm x 2mm x 2mm', commonUses: 'Garnishes, clear consommés, delicate sauce aromatics' },
  { name: 'Julienne (Matchstick)', frenchTerm: 'Allumette / Julienne', dimensions: '1.5mm x 1.5mm x 5cm', commonUses: 'Salads, stir-fries, soup vegetable nests' },
  { name: 'Batonnet', frenchTerm: 'Bâtonnet Standard', dimensions: '6mm x 6mm x 6cm', commonUses: 'Root vegetable side dishes, foundation for medium dice' },
  { name: 'Tourné (Seven-Sided Barrel)', frenchTerm: 'Pomme Tournée', dimensions: '5cm Long (7 Equal Facets)', commonUses: 'Classic French glazed root vegetables, haute cuisine plating' },
];

export const CulinaryAcademyTechniquesWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedCut, setSelectedCut] = useState<ClassicalCut>(KNIFE_CUTS[0]);

  return (
    <div className="relative min-h-screen bg-[#0f1216] text-slate-200 font-sans selection:bg-amber-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="culinary" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#161c24]/95 backdrop-blur border-b border-slate-800 px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-yellow-600 flex items-center justify-center text-slate-950 font-bold shadow-lg">
                <ChefHat size={18} />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
                  INSTITUT DE HAUTE CUISINE FRANÇAISE
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50">
                    Grand Diplôme
                  </span>
                </h1>
                <p className="text-xs text-slate-400">Classical Brigade de Cuisine Masterclass & Knife Precision Standards</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-amber-400 bg-amber-950/60 px-3 py-1 rounded border border-amber-600/40">
              Escoffier Curriculum Level III
            </span>
          </div>
        </div>
      </header>

      {/* Main Culinary Technique Matrix */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#1c2433] via-[#141b26] to-[#0d121a] border border-amber-900/30 rounded-2xl p-8 space-y-4 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-600/40">
              Fundamental Knife Skills
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Precision Knife Cuts & Caliper Tolerances
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              In professional haute cuisine, uniform knife cuts ensure identical surface-area heat transfer, consistent mouthfeel, and pristine visual geometry.
            </p>
          </div>
        </section>

        {/* Cuts Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Classical Cut Directory</h3>
            <div className="space-y-3">
              {KNIFE_CUTS.map((cut) => (
                <div
                  key={cut.name}
                  onClick={() => setSelectedCut(cut)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                    selectedCut.name === cut.name
                      ? 'bg-[#182233] border-amber-500 text-white shadow-lg'
                      : 'bg-[#121720] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white text-base">{cut.name}</span>
                      <span className="text-xs text-amber-400 italic">({cut.frenchTerm})</span>
                    </div>
                    <p className="text-xs text-slate-400 leading-snug">{cut.commonUses}</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-amber-300 bg-black/40 px-2.5 py-1 rounded border border-slate-800 whitespace-nowrap">
                    {cut.dimensions}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Mother Sauces Foundation */}
          <div className="lg:col-span-5 bg-[#121720] border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <h4 className="text-base font-bold text-white">The 5 Classical Mother Sauces (Grandes Sauces)</h4>
            <div className="space-y-2.5 text-xs text-slate-300">
              {[
                { sauce: 'Béchamel', base: 'White Roux + Whole Milk', note: 'Foundation for Mornay & Soubise' },
                { sauce: 'Velouté', base: 'Blonde Roux + White Veal/Chicken Stock', note: 'Foundation for Suprême & Allemande' },
                { sauce: 'Espagnole (Brown Sauce)', base: 'Brown Roux + Roasted Veal Stock + Mirepoix', note: 'Foundation for Demi-Glace & Bordelaise' },
                { sauce: 'Sauce Tomate', base: 'Rendered Salt Pork + Crushed Tomatoes + Roux', note: 'Foundation for Provençale' },
                { sauce: 'Hollandaise', base: 'Egg Yolks + Clarified Warm Butter Emulsion', note: 'Foundation for Béarnaise & Choron' },
              ].map((s) => (
                <div key={s.sauce} className="p-3 bg-[#0a0d12] border border-slate-800/80 rounded-lg space-y-0.5">
                  <div className="font-bold text-amber-300 text-sm">{s.sauce}</div>
                  <div className="text-slate-400">{s.base}</div>
                  <div className="text-[10px] text-slate-500 italic">{s.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="culinary" />
    </div>
  );
};

export default CulinaryAcademyTechniquesWebsite;
