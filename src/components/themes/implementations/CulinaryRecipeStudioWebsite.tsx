'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Clock, Users, Flame, Utensils, CheckCircle2, Circle, Scale, Bookmark, Heart } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface Ingredient {
  name: string;
  baseAmount: number;
  unit: string;
  checked: boolean;
}

const INITIAL_INGREDIENTS: Ingredient[] = [
  { name: 'Carnaroli or Acquerello Risotto Rice', baseAmount: 320, unit: 'g', checked: false },
  { name: 'Fresh Chanterelle & Porcini Mushrooms', baseAmount: 400, unit: 'g', checked: false },
  { name: '24-Month Parmigiano-Reggiano (Freshly Grated)', baseAmount: 80, unit: 'g', checked: false },
  { name: 'Cold Unsalted Cultured Butter (Cubed)', baseAmount: 60, unit: 'g', checked: false },
  { name: 'Simmering Homemade Chicken or Capon Broth', baseAmount: 1200, unit: 'ml', checked: false },
  { name: 'Dry White Wine (Pinot Grigio)', baseAmount: 150, unit: 'ml', checked: false },
];

export const CulinaryRecipeStudioWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [servings, setServings] = useState<number>(4);
  const [ingredients, setIngredients] = useState<Ingredient[]>(INITIAL_INGREDIENTS);

  const toggleIngredient = (idx: number) => {
    setIngredients(ingredients.map((ing, i) => (i === idx ? { ...ing, checked: !ing.checked } : ing)));
  };

  const scaleFactor = servings / 4;

  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-slate-800 font-sans selection:bg-amber-200 overflow-x-clip">
      <ThemeNavbar slug="recipe" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-4">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div>
              <h1 className="text-base font-serif font-bold text-slate-900 tracking-tight">
                CHEF&apos;S LAB • INTERACTIVE CULINARY COMPANION
              </h1>
              <p className="text-xs text-slate-500">Dynamic Scaling, Gram Measurement Precision & Timed Cooking Mode</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700">
              <Bookmark size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Recipe Studio */}
      <main className="max-w-5xl mx-auto px-8 py-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Recipe Overview & Scaler */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                Northern Italian Classical Technique
              </span>
              <h2 className="text-3xl font-serif font-bold text-slate-950">
                Risotto ai Funghi Porcini con Mantecatura all&apos;Onda
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-serif">
                A velvety, emulsion-rich risotto achieving the classical &ldquo;onda&rdquo; wave ripple through rapid cold butter and parmigiano whipping.
              </p>
            </div>

            <div className="flex items-center gap-6 text-xs text-slate-600 py-3 border-t border-b border-slate-200">
              <div className="flex items-center gap-1.5 font-semibold">
                <Clock size={14} className="text-amber-700" /> Prep: 15m • Cook: 25m
              </div>
              <div className="flex items-center gap-1.5 font-semibold">
                <Flame size={14} className="text-amber-700" /> Medium-High Simmer
              </div>
            </div>

            {/* Scaled Ingredients Checklist */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Ingredients</h3>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-500">Servings:</span>
                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden font-bold">
                    <button
                      onClick={() => setServings(Math.max(1, servings - 1))}
                      className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-slate-800">{servings}</span>
                    <button
                      onClick={() => setServings(servings + 1)}
                      className="px-2.5 py-1 bg-slate-50 hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                {ingredients.map((ing, idx) => (
                  <div
                    key={ing.name}
                    onClick={() => toggleIngredient(idx)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      ing.checked
                        ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                        : 'bg-white border-slate-100 text-slate-800 hover:border-amber-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {ing.checked ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Circle size={16} className="text-slate-300" />}
                      <span className="text-xs font-medium">{ing.name}</span>
                    </div>
                    <span className="font-mono text-xs font-bold text-amber-900">
                      {Math.round(ing.baseAmount * scaleFactor)} {ing.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Method Instructions */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">Preparation Steps</h3>

              <div className="space-y-4 text-xs leading-relaxed text-slate-700">
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">1. Tostatura (Toasting the Grain)</div>
                  <p>Toast Carnaroli dry in a heavy copper saucepan without oil until grains are hot to the touch and translucent at edges.</p>
                </div>

                <div className="space-y-1">
                  <div className="font-bold text-slate-900">2. Sfumatura & Broth Additions</div>
                  <p>Deglaze with cold white wine. Once absorbed, add simmering broth ladle-by-ladle, stirring continuously to extract starch.</p>
                </div>

                <div className="space-y-1">
                  <div className="font-bold text-slate-900">3. Mantecatura all&apos;Onda</div>
                  <p>Remove from heat at al dente (16 mins). Rest 1 minute, then vigorously beat in ice-cold butter cubes and Parmigiano until glossy.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 text-center">
              <button className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs transition-colors shadow-sm">
                Start Step-by-Step Cooking Timer
              </button>
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="recipe" />
    </div>
  );
};

export default CulinaryRecipeStudioWebsite;
