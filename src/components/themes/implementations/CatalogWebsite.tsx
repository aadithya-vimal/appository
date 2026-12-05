"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CatalogWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const items = [
    { id: "001", name: "Object No. 7", material: "Cast iron, oiled", dim: "24 × 12 × 6 cm", price: "$180" },
    { id: "002", name: "Textile Form", material: "Hand-loomed linen", dim: "60 × 40 cm", price: "$95" },
    { id: "003", name: "Vessel A", material: "Reduction-fired stoneware", dim: "Ø 18 × H 22 cm", price: "$240" },
    { id: "004", name: "Light Study", material: "Oxidized brass", dim: "Ø 30 cm", price: "$420" },
  ];
  return (
    <div className="relative min-h-screen w-full bg-[#FAFAF8] text-[#111] font-sans selection:bg-[#111] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="catalog" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-b border-neutral-200 pb-6">
          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-[0.5em]">CRAFT CATALOG · AUTUMN — WINTER 2026</span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mt-2">Object Studies</h1>
        </header>
        <div className="space-y-0">
          {items.map(item => (
            <div key={item.id} className={`grid border-b border-neutral-100 py-5 gap-4 ${isMobileView ? 'grid-cols-2' : 'grid-cols-[60px_1fr_1fr_1fr_80px]'} items-center`}>
              <span className="text-[10px] font-mono text-neutral-400">{item.id}</span>
              <span className="font-medium text-sm">{item.name}</span>
              <span className="text-xs text-neutral-500">{item.material}</span>
              <span className="text-xs text-neutral-400 font-mono">{item.dim}</span>
              <span className="text-sm font-bold text-right">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="catalog" />
    </div>
  );
};
