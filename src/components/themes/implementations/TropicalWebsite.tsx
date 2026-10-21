"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Palmtree, Droplets, Sparkles } from "lucide-react";

export const TropicalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#052E16] text-[#ECFDF5] font-sans selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // TROPICAL-JUNGLE
        </a>
      )}

      {/* Jungle canopy radiance */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-emerald-600/40 rounded-3xl bg-[#064E3B]/80 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-mono text-[#34D399] uppercase tracking-[0.3em] font-bold border-b border-emerald-600/30 pb-3">
            <span>EQUATORIAL RAINFOREST // MONSOON BIOME RESERVE</span>
            <span className="text-[#FBBF24]">HUMIDITY: 92%</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Jungle Canopy &amp;<br /><span className="text-[#F59E0B]">Monsoon</span>
          </h1>

          <p className="text-xs sm:text-sm text-emerald-200/80 max-w-xl leading-relaxed font-light">
            Split-leaf monstera fronds dripping with warm tropical rain, vibrant scarlet hibiscus blossoms, ripe mango groves, and the chorus of tree frogs at dusk.
          </p>
        </header>

        {/* Tropical Biodiversity */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Monstera Deliciosa",
              climate: "Deep Jungle Understory",
              desc: "Glossy fenestrated leaves adapted to allow monsoon torrents and dappled sunlight to pass through undamaged.",
            },
            {
              title: "Bird of Paradise",
              climate: "Strelitzia Reginae",
              desc: "Crane-like orange and brilliant cobalt blue sepals pollinated by sunbirds drinking sweet morning nectar.",
            },
            {
              title: "Warm Monsoon Rain",
              climate: "Equatorial Climate Cycle",
              desc: "Heavy afternoon downpours replenishing crystal clear freshwater cenotes and emerald jungle riverbeds.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#0B462D] border border-emerald-600/30 space-y-2 shadow-lg hover:border-[#34D399] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#FBBF24] font-bold uppercase block">
                {card.climate}
              </span>
              <h3 className="text-xl font-bold uppercase text-white">{card.title}</h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-600/30 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-400/60 uppercase tracking-widest font-bold">
          <span>AMAZON &amp; BORNEO PRIMARY ECOSYSTEMS</span>
          <span>AVERAGE TEMPERATURE: 28°C YEAR-ROUND</span>
        </footer>
      </div>
    </div>
  );
};
