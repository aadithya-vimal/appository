'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Utensils, Wine, Sparkles, Calendar, Clock, Star, Heart } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MenuCourse {
  courseNo: number;
  name: string;
  ingredients: string;
  winePairing: string;
}

const TASTING_COURSES: MenuCourse[] = [
  { courseNo: 1, name: 'Oscietra Caviar & Hokkaido Sea Urchin', ingredients: 'Smoked dashi gelée, crispy nori brioche, finger lime pearls', winePairing: 'Dom Pérignon Vintage 2013 Brut Champagne' },
  { courseNo: 2, name: 'Slow-Poached Brittany Blue Lobster', ingredients: 'Fermented white asparagus, lobster coral emulsion, verbena oil', winePairing: 'Domaine Leflaive Puligny-Montrachet 2020 Premier Cru' },
  { courseNo: 3, name: 'A5 Miyazaki Wagyu Tenderloin', ingredients: 'Charred morel mushrooms, aged black garlic jus, bone marrow sabayon', winePairing: 'Château Margaux 2010 Grand Cru Classé' },
  { courseNo: 4, name: 'Madagascar Vanilla & Roasted Fig Soufflé', ingredients: 'Fior di latte gelato, 25-year aged balsamic reduction', winePairing: 'Château d\'Yquem 2015 Sauternes' },
];

export const MichelinTastingMenuRestaurantWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#0e0c0a] text-[#f2ece4] font-serif selection:bg-[#d4af37] selection:text-black overflow-x-clip">
      <ThemeNavbar slug="restaurant" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#161310]/95 backdrop-blur border-b border-[#302820] px-8 py-4 font-sans">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#241f1a] hover:bg-[#332c25] text-[#d4af37] text-xs font-semibold border border-[#42392f] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center text-black font-bold">
                <Utensils size={16} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                  L&apos;ATELIER CULINAIRE • THREE MICHELIN STARS
                  <span className="text-amber-400 text-xs">★★★</span>
                </h1>
                <p className="text-[11px] text-[#9c8e7e]">Autumn Equinox 10-Course Gastronomy Tasting Experience</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button className="px-4 py-2 rounded-full bg-[#d4af37] hover:bg-[#c49f2b] text-black font-bold transition-colors shadow-sm">
              Reserve a Table
            </button>
          </div>
        </div>
      </header>

      {/* Main Tasting Menu */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        <div className="text-center space-y-3">
          <div className="text-xs uppercase font-sans tracking-widest text-[#d4af37]">
            Seasonal Degustation
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            The Autumn Terroir Tasting Odyssey
          </h2>
          <p className="text-sm text-[#aba093] italic max-w-lg mx-auto font-serif">
            A harmonious symphony of marine salinity, heirloom autumn harvest, and time-honored classical French culinary reduction.
          </p>
          <div className="text-xs font-sans text-[#d4af37] pt-2">
            $395 per guest • Sommelier Grand Cru Wine Pairing $240
          </div>
        </div>

        {/* Menu Courses */}
        <div className="space-y-8 border-t border-b border-[#2e261f] py-8">
          {TASTING_COURSES.map((course) => (
            <div key={course.courseNo} className="space-y-2 text-center">
              <div className="text-[11px] font-sans uppercase tracking-widest text-[#d4af37]">
                Course № {course.courseNo}
              </div>
              <h3 className="text-xl font-bold text-white">{course.name}</h3>
              <p className="text-xs text-[#aba093] font-sans max-w-md mx-auto">{course.ingredients}</p>
              <div className="text-xs text-amber-200/80 font-serif italic pt-1 flex items-center justify-center gap-1">
                <Wine size={12} className="text-[#d4af37]" /> {course.winePairing}
              </div>
            </div>
          ))}
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="restaurant" />
    </div>
  );
};

export default MichelinTastingMenuRestaurantWebsite;
