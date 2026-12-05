'use client';

import React from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock, Utensils, Wine, Sparkles, Flame } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const GastronomiqueCulinaryMagazineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-slate-800 font-serif selection:bg-orange-100 overflow-x-clip">
      <ThemeNavbar slug="food-magazine" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Masthead */}
      <header className=" bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-4 font-sans">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div>
              <h1 className="text-base font-serif font-bold tracking-tight text-slate-900">
                GASTRONOMIQUE • THE QUARTERLY OF CULINARY ARTS
              </h1>
              <p className="text-[11px] text-slate-500">Fermentation Traditions, Terroir Essays & Global Epicureanism</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-orange-800 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Volume IX • Autumn Harvest
            </span>
          </div>
        </div>
      </header>

      {/* Main Magazine Spread */}
      <main className="max-w-3xl mx-auto px-6 py-12 space-y-8">
        <div className="text-center space-y-3">
          <div className="text-xs uppercase font-sans tracking-widest text-orange-800 font-bold">
            Fermentation Alchemy
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-serif text-slate-950 leading-tight">
            The Living Architecture of Centuries-Old Cedar Koji Trays
          </h2>
          <p className="text-lg text-slate-600 italic font-serif">
            Inside the secluded micro-breweries of Nagano, where Aspergillus oryzae spores transform steamed heirloom grains into liquid umami gold.
          </p>

          <div className="flex items-center justify-center gap-4 pt-2 font-sans text-xs text-slate-500 border-t border-b border-slate-200 py-3">
            <span>Words by <strong>Kenji Sato</strong></span>
            <span>•</span>
            <span>Photography by <strong>Elena Rostova</strong></span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 9 min read</span>
          </div>
        </div>

        {/* Story Body */}
        <div className="space-y-6 text-lg leading-relaxed text-slate-800 font-serif">
          <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-slate-900">
            Deep within the misty cedar forests of the Japanese Alps, the morning air in the koji room is thick with the sweet, tropical aroma of blooming mycelium. Here, masters monitor thermal curves not with digital sensors, but through tactile touch and ancient intuition.
          </p>

          <blockquote className="my-8 py-4 px-6 border-l-4 border-orange-800 bg-orange-50/50 italic text-xl text-slate-900 font-serif">
            &ldquo;True miso and soy sauce are not manufactured; they are negotiated with billions of living organisms over four full seasonal cycles.&rdquo;
          </blockquote>

          <p>
            The resulting amino-acid profiles possess a depth that modern industrialized stainless-steel fermentation vats can never replicate, proving that time and micro-climate remain the greatest ingredients in high gastronomy.
          </p>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="food-magazine" />
    </div>
  );
};

export default GastronomiqueCulinaryMagazineWebsite;
