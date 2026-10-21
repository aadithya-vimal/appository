"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Droplets, Heart, Shield, Hammer } from "lucide-react";

export const SurvivalCraftWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0F130B] text-[#E0E8D0] font-mono selection:bg-[#EA580C] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#EA580C] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // SURVIVAL-CRAFT
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#365314] rounded-3xl bg-[#161D10] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#84CC16] uppercase tracking-[0.3em] font-black border-b border-[#365314] pb-3">
            <span>TAIGA WILDERNESS ISOLATION // DAY 14 (WINTER APPROACHING)</span>
            <span className="text-amber-400">CORE BODY TEMP: 36.6°C (WARM)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Campfire &amp;<br /><span className="text-[#EA580C]">Stone Hatchet</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Chopping fallen birch trees for shelter timber, smoking venison jerky over pine embers, collecting rain in split coconut shells, and keeping the night predators at bay.
          </p>
        </header>

        {/* Biometric Survival Meters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "74%", label: "Hunger Satiety", sub: "Smoked Meat Fed" },
            { metric: "48%", label: "Hydration", sub: "Boiled Spring Water" },
            { metric: "92%", label: "Stamina Gauge", sub: "Well-Rested Buff" },
            { metric: "100%", label: "Health Points", sub: "No Open Wounds" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#1A2313] border border-[#365314] space-y-1">
              <span className="text-[10px] text-[#84CC16] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Quick Crafting Blueprint Queue */}
        <div className="border border-[#365314] rounded-2xl bg-[#161D10] p-6 space-y-4">
          <span className="text-xs text-[#EA580C] uppercase tracking-wider block font-bold border-b border-neutral-800 pb-2">
            SURVIVAL CRAFTING BLUEPRINTS // INVENTORY STASH
          </span>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              {
                tool: "CRUDE FLINT HATCHET",
                cost: "2× Knapped Flint · 1× Birch Branch · 3× Plant Fiber",
                desc: "Essential tool for felling small pine saplings and butchering harvested game carcasses.",
              },
              {
                tool: "CLAY SOLAR WATER STILL",
                cost: "4× River Clay · 1× Tarp Plastic · 1× Collection Cup",
                desc: "Evaporates brackish seawater into 2 liters of pure drinkable distilled condensation daily.",
              },
              {
                tool: "A-FRAME LEAN-TO SHELTER",
                cost: "12× Fir Logs · 24× Spruce Boughs · 8× Vine Cordage",
                desc: "Insulated weatherproof forest shelter providing 100% windbreak warmth and save checkpoint.",
              },
            ].map((card, i) => (
              <div key={i} className="p-4 bg-[#1A2313] border border-neutral-800 rounded-xl space-y-1">
                <div className="text-sm font-bold text-white uppercase">{card.tool}</div>
                <div className="text-[10px] text-amber-300 font-mono">{card.cost}</div>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans pt-1">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-[#365314] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>SURVIVAL MANUAL PROTOCOL // CALORIES EXPENDED TODAY: 2,480 KCAL</span>
          <span>NIGHTFALL IN: 01 HOUR 14 MINUTES</span>
        </footer>
      </div>
    </div>
  );
};
