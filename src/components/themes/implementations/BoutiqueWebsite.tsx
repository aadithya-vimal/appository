"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ShoppingBag, Sparkles, Heart } from "lucide-react";

export const BoutiqueWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeCategory, setActiveCategory] = useState("all");

  const items = [
    {
      name: "Hand-Thrown Ceramic Carafe",
      batch: "Batch of 18",
      price: "€145",
      material: "Wild clay, wood-ash glaze",
    },
    {
      name: "Natural Indigo Dyed Smock",
      batch: "Edition of 12",
      price: "€280",
      material: "French raw flax linen",
    },
    {
      name: "Beeswax Pillar Candles",
      batch: "Set of 3",
      price: "€48",
      material: "100% forest apiary wax",
    },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F2] text-[#292621] font-serif selection:bg-[#B89B72] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#292621] text-[#FAF7F2] text-[10px] font-sans uppercase tracking-[0.25em] hover:bg-[#786953] transition-all shadow-md"
        >
          ← APPOSITORY // BOUTIQUE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b border-[#E6DEC8] pb-10 text-center space-y-4">
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#8C7A60] block font-medium">
            PETITE BOUTIQUE D'AUTEUR · MARAIS, PARIS
          </span>
          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-[#221F1A]">
            La Petite Épicerie
          </h1>
          <p className="text-xs font-sans text-[#786953] uppercase tracking-[0.25em] max-w-md mx-auto leading-relaxed">
            Objets du Quotidien Faits avec Âme · Petites Séries
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white/80 p-6 rounded-2xl border border-[#E6DEC8] space-y-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-full h-40 rounded-xl bg-[#F0EAE1] flex items-center justify-center text-[#B89B72]">
                <ShoppingBag className="w-8 h-8 opacity-40" />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#8C7A60]">
                    {item.batch}
                  </span>
                  <span className="text-sm font-sans font-bold text-[#221F1A]">{item.price}</span>
                </div>
                <h3 className="text-xl font-light italic text-[#221F1A]">{item.name}</h3>
                <p className="text-xs font-sans text-[#786953] pt-1">{item.material}</p>
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E6DEC8] pt-8 flex flex-wrap justify-between items-center text-xs font-sans text-[#8C7A60] uppercase tracking-widest">
          <span>7 Rue des Rosiers, 75004 Paris</span>
          <span>Mercredi au Samedi · 11:00 — 19:30</span>
        </footer>
      </div>
    </div>
  );
};
