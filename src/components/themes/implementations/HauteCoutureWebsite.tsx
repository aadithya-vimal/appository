"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Scissors, Sparkles, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HauteCoutureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FAF9F5] text-[#141414] font-serif selection:bg-[#141414] selection:text-[#FAF9F5] overflow-x-clip text-left">
      <ThemeNavbar slug="haute-couture" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b border-[#E2DED4] pb-12 text-center space-y-6">
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#8C8270] block">
            CHAMBRE SYNDICALE DE LA HAUTE COUTURE · PARIS
          </span>
          <h1 className="text-6xl sm:text-9xl font-extralight tracking-tight text-[#141414] italic">
            Maison Atelier
          </h1>
          <p className="text-xs font-sans text-[#6B6456] uppercase tracking-[0.25em] max-w-md mx-auto leading-relaxed">
            Collection Automne-Hiver · Pièces Uniques Façon Mains
          </p>
        </header>

        <div className={`grid gap-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              look: "Look 01",
              name: "Le Manteau Sculptural",
              hours: "340 Heures d'Atelier",
              detail: "Laine feutrée double-face, broderie de perles de verre soufflé aux poignets.",
            },
            {
              look: "Look 07",
              name: "La Robe Diaphane",
              hours: "520 Heures de Broderie",
              detail: "Mousseline de soie plissée au soleil, structure corsetée en baleines d'acier doux.",
            },
            {
              look: "Look 14",
              name: "Le Tailleur Bar Épuré",
              hours: "280 Heures d'Aiguille",
              detail: "Crêpe de laine noir mat, basques rembourrées à la crinoline de crin de cheval.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-4 border-t border-[#E2DED4] pt-6">
              <span className="text-[10px] font-sans tracking-[0.4em] uppercase text-[#8C8270] block">
                {item.look}
              </span>
              <h3 className="text-2xl font-light italic text-[#141414]">{item.name}</h3>
              <div className="text-[11px] font-sans text-[#A39985] uppercase tracking-wider">
                {item.hours}
              </div>
              <p className="text-xs font-sans text-[#544E42] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="haute-couture" footerNote={"Sur Rendez-Vous Uniquement 12, Place Vendôme, 75001 Paris"} />
    </div>
  );
};
