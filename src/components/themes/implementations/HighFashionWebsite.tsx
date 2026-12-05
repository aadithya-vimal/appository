"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Diamond } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HighFashionWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [currentLook, setCurrentLook] = useState<number>(1);
  const [booked, setBooked] = useState(false);

  const looks = [
    { id: 1, title: "Silhouette I · Obsidian Silk Gown", fabric: "Heavy Mulberry Crepe de Chine", details: "Hand-pleated sculptural bodice with bias-cut train" },
    { id: 2, title: "Silhouette II · Tailored Wool Tuxedo", fabric: "Super 180s Tasmanian Merino Wool", details: "Sharp peaked satin lapels with sculpted pagoda shoulders" },
    { id: 3, title: "Silhouette III · Organza Glass Cape", fabric: "Translucent Silk Organza with Gold Filigree", details: "Embroidered with 400 hours of artisanal bullion goldwork" },
  ];

  const active = looks[currentLook - 1];

  return (
    <div className="relative min-h-screen w-full bg-[#0D0D0D] text-[#F5F5F5] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="high-fashion" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      {/* Floating Standalone Return Button */}

      {/* Main Haute Couture Showcase Container */}
      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        {/* Top Maison Monogram Header */}
        <header className="text-center space-y-4 border-b border-[#2A2A2A] pb-8">
          <div className="inline-flex items-center gap-2 text-[#D4AF37] text-xs font-sans uppercase tracking-[0.4em]">
            <Diamond className="w-3.5 h-3.5" />
            <span>PARIS · MILAN · TOKYO</span>
            <Diamond className="w-3.5 h-3.5" />
          </div>

          <h1 className="text-4xl sm:text-7xl font-light uppercase tracking-[0.2em] text-white">
            MAISON D'OR
          </h1>

          <p className="text-xs font-sans tracking-[0.3em] uppercase text-neutral-400 max-w-md mx-auto">
            Haute Couture Collection · Automne / Hiver 2026
          </p>
        </header>

        {/* Curated Runway Hero Section */}
        <section className={`grid gap-10 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} items-center`}>
          {/* Runway Visual Box (6 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-6"} p-8 sm:p-12 bg-neutral-900 border border-[#2A2A2A] relative flex flex-col justify-between min-h-[420px] shadow-2xl`}>
            <div className="flex justify-between items-center text-xs font-sans tracking-widest text-[#D4AF37]">
              <span>LOOK {currentLook} OF 3</span>
              <span>HAUTE COUTURE EXCLUSIVE</span>
            </div>

            {/* Silhouette Monogram Visual */}
            <div className="my-8 text-center space-y-4">
              <div className="w-24 h-24 mx-auto border border-[#D4AF37]/40 rounded-full flex items-center justify-center text-[#D4AF37] font-sans text-3xl font-light tracking-tighter">
                MD
              </div>
              <h3 className="text-2xl sm:text-3xl font-light text-white italic">
                {active.title}
              </h3>
            </div>

            {/* Carousel Navigation */}
            <div className="flex justify-between items-center border-t border-neutral-800 pt-4">
              <button
                onClick={() => setCurrentLook((c) => (c === 1 ? 3 : c - 1))}
                className="p-2 text-neutral-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-xs font-sans tracking-widest uppercase text-neutral-400">
                {active.fabric}
              </span>
              <button
                onClick={() => setCurrentLook((c) => (c === 3 ? 1 : c + 1))}
                className="p-2 text-neutral-400 hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Maison Editorial Narrative & Private Consultation (6 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-6"} space-y-6 text-left`}>
            <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#D4AF37] block">
              THE ART OF PURE SILHOUETTE
            </span>

            <h2 className="text-3xl sm:text-4xl font-light leading-snug text-white">
              Sculpted fabric commanding physical presence without excess.
            </h2>

            <p className="text-sm font-light text-neutral-300 leading-relaxed font-sans">
              Each couture garment is measured, basted, and hand-finished across seventy hours in our Rue du Faubourg Saint-Honoré atelier. We construct garments that celebrate the architectural grace of the human form.
            </p>

            <div className="pt-4">
              <button
                onClick={() => setBooked(!booked)}
                className="px-8 py-3.5 bg-white hover:bg-[#D4AF37] text-black font-sans text-xs uppercase tracking-[0.25em] font-semibold transition-colors flex items-center gap-3"
              >
                <span>{booked ? "PRIVATE SALON CONFIRMED" : "REQUEST PRIVATE SALON FITTING"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 3 Maison Principles */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} border-t border-neutral-800 pt-8`}>
          <div className="space-y-2">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#D4AF37] uppercase">I. LE GRAIN</span>
            <h4 className="text-lg font-light text-white">Artisanal Weaving</h4>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed font-light">
              Bespoke silks and cashmeres milled exclusively in Biella and Lyon on heritage shuttle looms.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#D4AF37] uppercase">II. LA COUPE</span>
            <h4 className="text-lg font-light text-white">Bespoke Fitting</h4>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed font-light">
              Three individual client fittings conducted on custom padded dress forms mirroring personal posture.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-sans tracking-[0.25em] text-[#D4AF37] uppercase">III. LE DETAIL</span>
            <h4 className="text-lg font-light text-white">Hand Goldwork</h4>
            <p className="text-xs font-sans text-neutral-400 leading-relaxed font-light">
              Gold bullion wire and natural mother-of-pearl buttons secured with knotted silk threads.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="high-fashion" />
    </div>
  );
};
