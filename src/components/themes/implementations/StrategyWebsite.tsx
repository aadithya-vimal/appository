"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Shield, Coins, BookOpen, Crown } from "lucide-react";

export const StrategyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#11161D] text-[#E2E8F0] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // 4X-CIVILIZATION
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 rounded-3xl bg-[#1A222C] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#F59E0B] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>IMPERIAL CHANCELLERY // 4X GRAND STRATEGY OVERVIEW</span>
            <span className="text-blue-400">TURN 284 // INDUSTRIAL ERA · 1860 CE</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Empire Economy &amp;<br /><span className="text-[#F59E0B]">Diplomacy</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Managing 14 continental territories, deep-sea merchant trade convoys, steam locomotive rail infrastructure, technological tech tree breakthroughs, and global balance of power.
          </p>
        </header>

        {/* Turn Resource Inflow */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { yieldRate: "+420 GOLD", label: "National Treasury", sub: "Trade Routes: +180" },
            { yieldRate: "+180 PROD", label: "Industrial Output", sub: "Steam Factories" },
            { yieldRate: "+95 SCIENCE", label: "Research Rate", sub: "Tech: Electricity (4 Turns)" },
            { yieldRate: "+65 CULTURE", label: "Civic Tree", sub: "Ideology: Democracy" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#1A222C] border border-slate-700 space-y-1">
              <span className="text-[10px] text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.yieldRate}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Empire Strategic Pillars */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Continental Rail Network",
              benefit: "+25% Production & Instant Troop Movement",
              desc: "Connecting deep-water iron mines to coastal shipyards, doubling domestic factory manufacturing velocity.",
            },
            {
              title: "Maritime Trade Convoys",
              benefit: "12 Active Commercial Frigate Fleets",
              desc: "Controlling key oceanic choke-points and straits to secure monopoly import tariffs on silk, spices, and rubber.",
            },
            {
              title: "Mutual Defense Treaty",
              benefit: "Allied with Northern Republic",
              desc: "Pact of iron deterring expansionist empires from declaring unprovoked colonial border skirmishes.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#1A222C] border border-slate-700 space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase">{card.benefit}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>VICTORY CONDITIONS: DOMINATION · SCIENCE · CULTURE · ECONOMIC</span>
          <span>AUTOSAVE SAVED // NEXT TURN READY</span>
        </footer>
      </div>
    </div>
  );
};
