"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Sparkles, Heart } from "lucide-react";

export const CreamPastryAtelierWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E8] text-[#3D2C1E] font-serif selection:bg-[#E5B574] selection:text-[#3D2C1E] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#3D2C1E] text-[#FAF5E8] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#B45309] transition-all shadow-md"
        >
          ← APPOSITORY // CRÈME-BRÛLÉE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#E2D2B8] rounded-[36px] bg-white/90 p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-sans text-[#B45309] uppercase tracking-[0.3em] font-bold">
            <span>PÂTISSERIE ET SALON DE THÉ // BOURBON VANILLA CRÈME</span>
            <span className="text-neutral-500">PARIS 1ER ARRONDISSEMENT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#3D2C1E] leading-none">
            Double Cream &amp;<br /><span className="text-[#B45309] not-italic font-normal">Vanilla Caviar</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Rich raw Normandy cream folded with Madagascar vanilla bean seeds, egg yolks beaten until ribbon stage, blowtorch-caramelized demerara sugar crusts shattered with a dessert spoon.
          </p>
        </header>

        {/* Pâtisserie Creations */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              creation: "TRADITIONAL CRÈME BRÛLÉE",
              crust: "Torched Turbinado Sugar Glass",
              desc: "Chilled silky egg custard infused with whole split vanilla pods, beneath a hot gossamer layer of amber caramel.",
            },
            {
              creation: "MILLE-FEUILLE À LA VANILLE",
              crust: "Caramelized Inverted Puff Pastry",
              desc: "Three crisp layers of flaky puff pastry layered with whipped mascarpone vanilla bean diplomat cream.",
            },
            {
              creation: "CHOUX CRÈME CHANTILLY",
              crust: "Craquelin Butter Crunch",
              desc: "Golden choux buns baked with a sweet craquelin crust, piped generously with cloud-soft double-whipped Chantilly cream.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#E2D2B8] space-y-2 shadow-sm hover:border-[#B45309] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#B45309] uppercase tracking-wider block font-bold">
                {item.crust}
              </span>
              <h3 className="text-lg font-normal italic text-[#3D2C1E]">{item.creation}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E2D2B8] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>NORMANDY FARM DIRECT HEAVY CREAM 48% BUTTERFAT</span>
          <span>SERVED AT ROOM TEMPERATURE // CRACK WITH CONFIDENCE</span>
        </footer>
      </div>
    </div>
  );
};
