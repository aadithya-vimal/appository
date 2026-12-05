'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Search, Compass, Globe, History, Layers, ExternalLink, Bookmark } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const UniversalEncyclopediaReferenceWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#fcfbf9] text-slate-800 font-serif selection:bg-blue-100 overflow-x-clip">
      <ThemeNavbar slug="reference" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-3.5 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-amber-300 font-bold">
                <BookOpen size={16} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-slate-900">
                  ENCYCLOPÆDIA COMPENDIUM & REFERENCE ARCHIVE
                </h1>
                <p className="text-[11px] text-slate-500">Universal Taxonomy • Verified Scholarly Reference</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="relative w-64">
              <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search 850,000 articles..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Encyclopedia Article */}
      <main className="max-w-6xl mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Article Body */}
          <div className="lg:col-span-8 space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs uppercase font-sans tracking-wider text-slate-400 font-bold">
                Astronomy & Celestial Mechanics • Article № 49102
              </span>
              <h2 className="text-3xl font-bold font-serif text-slate-950 mt-1">
                Lagrange Points (L1–L5)
              </h2>
              <div className="text-xs font-sans text-slate-500 mt-1">
                Etymology: Named after Italian-French mathematician <em>Joseph-Louis Lagrange</em> (1772)
              </div>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-slate-800">
              <p>
                In celestial mechanics, the <strong>Lagrange points</strong> (also known as libration points) are five positions in an orbital configuration where the gravitational forces of two large bodies and the centrifugal force balance each other.
              </p>

              <h3 className="text-xl font-bold text-slate-900 font-serif pt-2">The Collinear Points (L1, L2, L3)</h3>
              <p>
                The three collinear points lie along the line connecting the centers of the two primary masses. The L2 point, situated approximately 1.5 million kilometers sunward/antisunward from Earth, provides an ideal unoccluded vantage for space observatories, including the <em>James Webb Space Telescope</em> and <em>Euclid</em>.
              </p>

              <h3 className="text-xl font-bold text-slate-900 font-serif pt-2">The Trojan Points (L4, L5)</h3>
              <p>
                The L4 and L5 points form equilateral triangles with the two main bodies. These triangular points are stable equilibria for mass ratios greater than 24.96, giving rise to stable populations of Trojan asteroids in Jupiter&apos;s orbit.
              </p>
            </div>
          </div>

          {/* Right Factbox Infobox Sidebar */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4 font-sans text-xs shadow-sm h-fit">
            <div className="bg-slate-100 p-3 rounded-lg text-center font-bold text-slate-900 border border-slate-200">
              Summary Factbox: Lagrange Points
            </div>

            <div className="space-y-2 text-slate-700">
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">First Derived:</span>
                <span className="font-semibold text-slate-900">1772 (Three-Body Problem)</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Total Points:</span>
                <span className="font-semibold text-slate-900">5 (3 Collinear, 2 Trojan)</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Earth-Sun L2 Distance:</span>
                <span className="font-semibold text-slate-900">~1.5 × 10⁶ km</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-500">Active Observatories:</span>
                <span className="font-semibold text-slate-900">JWST, Gaia, Euclid</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Peer-reviewed revision 2026.4</span>
              <span className="text-blue-600 hover:underline cursor-pointer flex items-center gap-0.5">
                Cite <ExternalLink size={10} />
              </span>
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="reference" />
    </div>
  );
};

export default UniversalEncyclopediaReferenceWebsite;
