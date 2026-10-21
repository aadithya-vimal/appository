"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Sparkles, Shield, RotateCw } from "lucide-react";

export const InventoryUiWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedItem, setSelectedItem] = useState("PUMP SHOTGUN W-870");

  return (
    <div className="relative min-h-screen w-full bg-[#0E1116] text-[#E2E8F0] font-mono selection:bg-[#22C55E] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#22C55E] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(34,197,94,0.6)]"
        >
          ← APPOSITORY // ATTACHÉ-CASE-GRID
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 rounded-2xl bg-[#151A22] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#22C55E] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>ATTACHÉ CASE XL (SIZE 8 × 12 SLOTS) // SPATIAL STORAGE</span>
            <span className="text-amber-400">WEIGHT: 24.8 / 35.0 KG (NORMAL)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Grid Inventory &amp;<br /><span className="text-[#22C55E]">Item Fitting</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed font-sans font-light">
            Tetris item placement puzzle, 90-degree item rotation, combining Green + Red medicinal herbs for full health restoration, and tactical briefcase optimization.
          </p>
        </header>

        {/* Inventory Case Grid Representation */}
        <div className="border-2 border-slate-700 rounded-2xl bg-[#10141C] p-6 space-y-4">
          <div className="flex justify-between items-center text-xs font-bold uppercase border-b border-slate-800 pb-2">
            <span className="text-[#22C55E]">ACTIVE ATTACHÉ COMPARTMENTS</span>
            <span className="text-slate-500">CLICK ITEM TO INSPECT</span>
          </div>

          <div className={`grid gap-3 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              {
                name: "W-870 PUMP SHOTGUN",
                slots: "Takes 2 × 8 Slots (16 Grid Units)",
                ammo: "8 / 8 Shells 12-Gauge",
                desc: "High close-range spread damage capable of decapitating infected villagers.",
              },
              {
                name: "MIXED HERB (G + R + Y)",
                slots: "Takes 1 × 2 Slots (2 Grid Units)",
                ammo: "Single Use Full Heal + HP Boost",
                desc: "Triple herb concoction completely restoring health and permanently extending max vitality gauge.",
              },
              {
                name: "TMP SUBMACHINE GUN",
                slots: "Takes 2 × 3 Slots (6 Grid Units)",
                ammo: "50 / 50 Rounds 9mm Parabellum",
                desc: "High cyclic rate of fire with attachable shoulder stock minimizing muzzle climb.",
              },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => setSelectedItem(item.name)}
                className={`p-4 rounded-xl text-left border-2 space-y-2 transition-all ${
                  selectedItem === item.name
                    ? "border-[#22C55E] bg-[#16201B] shadow-[0_0_15px_rgba(34,197,94,0.3)]"
                    : "border-slate-800 bg-[#141922] hover:border-slate-600"
                }`}
              >
                <div className="text-sm font-bold text-white uppercase">{item.name}</div>
                <div className="text-xs font-mono text-[#22C55E]">{item.slots}</div>
                <div className="text-[11px] text-amber-400 font-mono">{item.ammo}</div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans pt-1">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>PRESS [R] KEY TO ROTATE ITEM 90 DEGREES</span>
          <span>MERCHANT UPGRADE: XXL CASE AVAILABLE AT CHAPTER 4</span>
        </footer>
      </div>
    </div>
  );
};
