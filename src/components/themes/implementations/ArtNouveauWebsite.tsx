"use client";

import React, { useState } from "react";
import { Sparkles, Flower2, Leaf, Feather, ArrowRight, Heart } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ArtNouveauWebsiteProps {
  isStandalone?: boolean;
}

export const ArtNouveauWebsite: React.FC<ArtNouveauWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedExposition, setSelectedExposition] = useState(0);

  const expositions = [
    { title: "La Vigne d'Or", artist: "Alphonse Mucha", year: "1898", medium: "Lithographie & Feuille d'Or" },
    { title: "Verre Ondulant", artist: "Émile Gallé", year: "1902", medium: "Pâte de Verre Camée" },
    { title: "Ferronnerie Végétale", artist: "Hector Guimard", year: "1900", medium: "Fonte de Fer Sculptée" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#F7F3E9] text-[#243320] font-serif selection:bg-[#3D5236] selection:text-[#F7F3E9] overflow-x-clip text-left">
      <ThemeNavbar slug="art-nouveau" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      {/* Floating Standalone Return Button */}

      {/* Decorative Whiplash Border Container */}
      <div className="max-w-5xl mx-auto border-2 border-[#D4AF37]/60 p-4 sm:p-10 rounded-[3rem] relative shadow-[0_10px_40px_rgba(36,51,32,0.06)] bg-[#FCFAF5]">
        {/* Ornamental Botanical Corner Flourishes */}
        <div className="absolute top-4 left-6 text-[#D4AF37] text-xs font-sans tracking-[0.25em] uppercase flex items-center gap-1">
          <Leaf className="w-3.5 h-3.5 fill-current" />
          <span>Atelier de Flore</span>
        </div>
        <div className="absolute top-4 right-6 text-[#D4AF37] text-xs font-sans tracking-[0.25em] uppercase flex items-center gap-1">
          <span>Paris 1900</span>
          <Flower2 className="w-3.5 h-3.5 fill-current" />
        </div>

        {/* Masthead Header */}
        <header className="text-center pt-8 pb-8 border-b border-[#D4AF37]/40 space-y-3">
          <span className="text-[11px] font-sans uppercase tracking-[0.35em] text-[#3D5236] block">
            Exposition Universelle • Beaux-Arts & Nature
          </span>
          <h1 className="text-3xl sm:text-6xl tracking-[0.1em] font-normal italic text-[#243320]">
            Art Nouveau
          </h1>
          <div className="flex items-center justify-center gap-3 text-[#D4AF37]">
            <span className="h-[1px] w-12 bg-[#D4AF37]/50" />
            <Flower2 className="w-4 h-4" />
            <span className="h-[1px] w-12 bg-[#D4AF37]/50" />
          </div>
        </header>

        {/* Whiplash Curve Hero */}
        <section className="py-12 text-center space-y-8 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#3D5236]/10 text-xs font-sans text-[#3D5236] border border-[#3D5236]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="tracking-wider">Sinuous Curves • Botanical Geometry</span>
          </div>

          <h2 className={`${isMobileView ? "text-2xl" : "text-4xl sm:text-5xl"} font-light tracking-wide leading-tight italic`}>
            “Nature is the supreme architect; in her stems and tendrils lies all geometry.”
          </h2>

          <p className="text-sm sm:text-base font-sans text-[#4A5D45] leading-relaxed max-w-2xl mx-auto">
            Breaking free from cold historical mimicry, Art Nouveau derives organic rhythm from the living world. Sinuous whiplash linework, asymmetrical botanical contours, and decorative floral unity transform functional spaces into poetic environments.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button className="px-8 py-3.5 bg-[#243320] hover:bg-[#3D5236] text-[#F7F3E9] text-xs font-sans uppercase tracking-[0.25em] rounded-full border border-[#D4AF37] transition-colors shadow-sm">
              Visiter le Salon
            </button>
            <button className="px-8 py-3.5 bg-transparent hover:bg-[#3D5236]/10 text-[#243320] text-xs font-sans uppercase tracking-[0.25em] rounded-full border border-[#243320]/30 transition-colors">
              Catalogue Raisonné
            </button>
          </div>
        </section>

        {/* Expositions Gallery */}
        <section className="pt-8 border-t border-[#D4AF37]/40 space-y-6">
          <div className="flex items-center justify-between text-xs font-sans uppercase tracking-[0.2em] text-[#3D5236]">
            <span>Œuvres Majeures</span>
            <span>03 Spécimens</span>
          </div>

          <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {expositions.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedExposition(idx)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                  selectedExposition === idx
                    ? "bg-[#3D5236] text-[#F7F3E9] border-[#D4AF37] shadow-lg"
                    : "bg-[#F7F3E9]/60 border-[#D4AF37]/40 text-[#243320] hover:border-[#3D5236]"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-sans mb-3 opacity-80">
                  <span>{item.year}</span>
                  <Leaf className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-xl font-normal tracking-wide">{item.title}</h3>
                <div className="text-xs mt-1 font-sans italic opacity-90">{item.artist}</div>
                <p className="text-[11px] font-sans mt-3 opacity-75 leading-relaxed">{item.medium}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="art-nouveau" />
    </div>
  );
};
