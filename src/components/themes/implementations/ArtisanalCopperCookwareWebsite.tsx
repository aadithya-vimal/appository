"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Sparkles, Hammer, Compass } from "lucide-react";

export const ArtisanalCopperCookwareWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#18110B] text-[#F3E8DF] font-serif selection:bg-[#EA580C] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#EA580C] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // MAUVIEL-COPPER-1830
        </a>
      )}

      {/* Hand-hammered solid copper patina */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#EA580C] bg-[#24170E] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#EA580C] uppercase tracking-[0.3em] font-bold border-b border-[#3D2517] pb-3">
            <span>NORMANDY COPPERSMITH GUILD // VILLEDIEU-LES-POÊLES DEPUIS 1830</span>
            <span className="text-amber-300">THERMAL CONDUCTIVITY: 401 W/M·K</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Hammered Copper &amp;<br /><span className="text-[#EA580C]">Molten Tin</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Heavy 2.5mm solid copper sauté pans responding instantaneously to subtle flame adjustments, hand-wiped molten tin linings, and sand-cast iron handles riveted with three solid copper rivets.
          </p>
        </header>

        {/* Coppersmith Technical Benchmarks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "2.5 MM", label: "Pure Red Copper", sub: "Extra-Heavy Commercial Gauge" },
            { metric: "401 W/M·K", label: "Heat Conduction", sub: "25× Faster Than Stainless" },
            { metric: "HAND-TINNED", label: "Molten Tin Lining", sub: "Non-Reactive Food Surface" },
            { metric: "CAST IRON", label: "Riveted Handles", sub: "Stay-Cool Thermal Break" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#20140B] border-2 border-[#EA580C]/60 space-y-1">
              <span className="text-[10px] font-mono text-[#EA580C] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Cookware Lineage */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              piece: "THE 28CM SAUTÉ PAN",
              utility: "Reduction Sauces & Searing",
              desc: "Straight vertical sidewalls minimizing evaporation splatters while allowing precise caramelization of meat drippings.",
            },
            {
              piece: "UNLINED JAM CAULDRON",
              utility: "Sugar Confectionery & Preserves",
              desc: "Bare unlined copper bonding with fruit pectin to create jewel-bright clear strawberry jams without artificial thickeners.",
            },
            {
              piece: "TRADITIONAL CANELÉ MOULDS",
              utility: "Bordeaux Caramelized Pastry",
              desc: "Fluted copper cups distributing violent oven heat to produce deeply crunchy mahogany caramelized crusts around custardy centers.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-[#20140B] border border-[#EA580C]/40 space-y-2 hover:border-[#EA580C] transition-colors"
            >
              <h3 className="text-base font-bold uppercase text-white">{card.piece}</h3>
              <span className="text-[10px] font-mono text-[#0D9488] font-bold uppercase block">
                {card.utility}
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3D2517] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE TIMELESS INSTRUMENT OF FRENCH GASTRONOMY // PAUL BOCUSE ATELIER</span>
          <span>RE-TINNING SERVICE GUARANTEED FOR LIFE</span>
        </footer>
      </div>
    </div>
  );
};
