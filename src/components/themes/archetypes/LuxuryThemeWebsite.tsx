"use client";

import React, { useState } from "react";
import { ArrowUpRight, Sparkles, Diamond, Check, X } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface LuxuryThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const LuxuryThemeWebsite: React.FC<LuxuryThemeWebsiteProps> = ({
  themeName = "Quiet Luxury",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [modalOpen, setModalOpen] = useState(false);

  const lookbook = [
    { title: "Série Noire", desc: "Tailored wool drape with structured satin lapel.", season: "Automne / Hiver" },
    { title: "L'Ombre Dorée", desc: "Hand-finished cashmere woven in Biella, Italy.", season: "Édition Limitée" },
    { title: "Chambre 04", desc: "Brushed bronze hardware with vegetable-tanned calfskin.", season: "Pièce Unique" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#FAF8F5] text-[#1C1A17] font-serif selection:bg-[#D4AF37] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-6 sm:p-14">
      {/* Floating Standalone Return Button */}

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Masthead */}
        <header className="border-b border-[#E5DFD7] pb-6 flex flex-wrap gap-2 items-center justify-between">
          <div className="text-center w-full">
            <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#8C827A] block mb-2">
              Maison de Conception • Fondée 2026
            </span>
            <h2 className="text-2xl sm:text-3xl tracking-[0.15em] font-normal uppercase text-[#1C1A17]">
              {themeName}
            </h2>
          </div>
        </header>

        {/* Hero Experience */}
        <section className="text-center space-y-8 max-w-3xl mx-auto">
          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#B39359] block">
            Édition Première
          </span>
          <h1 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-6xl"} font-light tracking-tight leading-tight italic`}>
            Silence is the ultimate expression of luxury.
          </h1>
          <p className="text-sm sm:text-base font-sans text-[#6B635B] font-light leading-relaxed max-w-xl mx-auto">
            Unforced elegance, meticulous restraint, and immaculate materials. True distinction requires neither shouting nor ornamental excess.
          </p>

          <div className="pt-4">
            <button
              onClick={() => setModalOpen(true)}
              className="px-8 py-3.5 bg-[#1C1A17] text-[#FAF8F5] font-sans text-xs uppercase tracking-[0.2em] hover:bg-[#B39359] transition-colors"
            >
              Private Consultation
            </button>
          </div>
        </section>

        {/* Lookbook Gallery */}
        <section className="space-y-6 pt-8 border-t border-[#E5DFD7]">
          <div className="flex items-center justify-between font-sans text-xs uppercase tracking-widest text-[#8C827A]">
            <span>Curated Collection</span>
            <span>03 Compositions</span>
          </div>

          <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
            {lookbook.map((item, idx) => (
              <div key={idx} className="group p-6 bg-white border border-[#EBE5DE] space-y-4 hover:border-[#B39359] transition-all">
                <div className="h-44 bg-[#F2EDE7] flex items-center justify-center text-[#B39359]/60 font-sans text-xs tracking-widest uppercase">
                  Étude 0{idx + 1}
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#8C827A]">{item.season}</span>
                  <h3 className="text-lg font-normal tracking-wide">{item.title}</h3>
                  <p className="text-xs font-sans text-[#6B635B] leading-relaxed pt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Atelier Consultation Modal */}
      </div>
      <ThemeEcosystemSuite slug="luxury" />
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] p-8 max-w-md w-full border border-[#DCD6CD] shadow-2xl relative space-y-4">
            <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-[#8C827A] hover:text-black">
              <X className="w-5 h-5" />
            </button>
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#B39359]">Atelier Service</span>
            <h3 className="text-xl font-normal">Private Concierge Request</h3>
            <p className="text-xs font-sans text-[#6B635B] leading-relaxed">
              Our design directors provide private architectural styling consultations for bespoke luxury engagements.
            </p>
            <button
              onClick={() => setModalOpen(false)}
              className="w-full py-3 bg-[#1C1A17] text-white font-sans text-xs uppercase tracking-widest mt-4"
            >
              Confirm Engagement
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
