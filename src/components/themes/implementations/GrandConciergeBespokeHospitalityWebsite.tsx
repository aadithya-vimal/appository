'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Key, Bell, Utensils, Wine, Clock, HeartHandshake, PhoneCall } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ConciergeService {
  title: string;
  category: string;
  turnaround: string;
  description: string;
}

const SERVICES: ConciergeService[] = [
  { title: 'Private Sommelier Wine Cellar Curations', category: 'Gastronomy & Rare Vintages', turnaround: '2 Hours Notice', description: 'Personalized Grand Cru Bordeaux & Burgundy pairings selected by our Head Sommelier for in-suite dining.' },
  { title: 'Chauffeured Rolls-Royce Phantom Transfer', category: 'Bespoke Mobility', turnaround: 'On Demand', description: 'White-glove airport tarmac transfer and private day excursions through the scenic countryside.' },
  { title: 'Private After-Hours Museum & Opera Access', category: 'Cultural Access', turnaround: '24 Hours Notice', description: 'Curator-led private salon tours of premier national galleries and VIP royal box reservations.' },
];

export const GrandConciergeBespokeHospitalityWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#0e0d0c] text-[#f2ede4] font-serif selection:bg-[#c5a059] selection:text-black overflow-x-clip">
      <ThemeNavbar slug="hospitality" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Gold Banner */}
      <div className="bg-[#1a1714] border-b border-[#2e2924] text-[#c5a059] text-[11px] px-8 py-2.5 flex items-center justify-between font-sans tracking-widest uppercase">
        <div className="flex items-center gap-4">
          <span>Les Clefs d&apos;Or Certified Concierge Desk</span>
          <span className="hidden md:inline text-[#574d44]">|</span>
          <span className="hidden md:inline text-[#a39485]">Suite 1402 • The Presidential Penthouse</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:underline cursor-pointer">Dial 0 for Butler</span>
        </div>
      </div>

      {/* Main Luxury Header */}
      <header className=" bg-[#141210]/95 backdrop-blur border-b border-[#2e2924] px-8 py-5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#241f1a] hover:bg-[#332c25] text-[#c5a059] text-xs font-sans font-semibold border border-[#42392f] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#c5a059] flex items-center justify-center text-black font-serif font-bold text-lg shadow-md shadow-black/40">
                L
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-[#f2ede4]">
                  LE GRAND CONCIERGE & PRIVATE RESIDENCES
                </h1>
                <p className="text-xs text-[#9c8e7e] font-sans">Bespoke Ultra-Luxury Hospitality & White-Glove Guest Services</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-sans">
            <button className="px-4 py-2 rounded-full bg-[#c5a059] hover:bg-[#b08d47] text-black font-bold transition-colors shadow-sm flex items-center gap-1.5">
              <Bell size={14} /> Request Concierge
            </button>
          </div>
        </div>
      </header>

      {/* Main Hospitality Layout */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#1c1814] via-[#241f1a] to-[#141210] border border-[#3b332a] rounded-2xl p-8 md:p-12 space-y-4 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-sans uppercase tracking-widest text-[#c5a059] bg-[#332c25] px-3 py-1 rounded-full border border-[#4d4236] inline-block">
              Dedicated 24/7 Butler Service
            </span>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#f2ede4]">
              Anticipating Every Desire with Unrivaled Discretion & Artistry
            </h2>
            <p className="text-sm text-[#b8ab9b] leading-relaxed font-sans">
              From private jet handling to bespoke culinary experiences crafted by triple-Michelin-starred maestros, our concierge team delivers flawless execution for our distinguished patrons.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="space-y-4">
          <h3 className="text-xl font-bold text-[#f2ede4]">Bespoke Guest Requests</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="bg-[#161412] border border-[#2e2924] hover:border-[#c5a059]/60 p-6 rounded-xl space-y-4 transition-all shadow-md flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-sans text-[#c5a059]">
                    <span>{s.category}</span>
                    <span className="text-[#8c7e70]">{s.turnaround}</span>
                  </div>
                  <h4 className="text-lg font-bold text-[#f2ede4] leading-snug">{s.title}</h4>
                  <p className="text-xs font-sans text-[#9c8e7e] leading-relaxed">{s.description}</p>
                </div>

                <div className="pt-3 border-t border-[#29241f] text-xs font-sans">
                  <button className="text-[#c5a059] hover:underline font-semibold flex items-center gap-1">
                    Book Service with Butler ➔
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="hospitality" />
    </div>
  );
};

export default GrandConciergeBespokeHospitalityWebsite;
