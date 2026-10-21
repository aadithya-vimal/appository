"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Shield, Zap, Flame, Award } from "lucide-react";

export const LootCollectibleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeTier, setActiveTier] = useState("EXOTIC");

  return (
    <div className="relative min-h-screen w-full bg-[#08090D] text-[#EDEAF5] font-mono selection:bg-[#FF9E00] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF9E00] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(255,158,0,0.6)]"
        >
          ← APPOSITORY // GOD-ROLL-LOOT
        </a>
      )}

      {/* Radiant golden vertical loot pillar glow */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#FF9E00] rounded-3xl bg-[#12131A] p-8 sm:p-14 space-y-6 shadow-[0_0_40px_rgba(255,158,0,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#FF9E00] uppercase tracking-[0.3em] font-black border-b border-amber-900/50 pb-3">
            <span>VAULT BOSS DEFEATED // EXOTIC ENGRAM DROP VERIFIED</span>
            <span className="text-amber-300">ITEM POWER LEVEL: 1810 (HARD CAP)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Exotic Engram &amp;<br /><span className="text-[#FF9E00]">God Roll Loot</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Radiant golden light pillars erupting from defeated raid bosses, curated perk combinations, masterworked catalysts, and the dopamine rush of legendary loot drops.
          </p>
        </header>

        {/* Color-Coded Rarity Tiers */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-5"}`}>
          {[
            { tier: "COMMON", color: "border-neutral-600 text-neutral-400 bg-neutral-900/60", drop: "Base Scrap" },
            { tier: "UNCOMMON", color: "border-emerald-500 text-emerald-400 bg-emerald-950/40", drop: "Refined Gear" },
            { tier: "RARE", color: "border-blue-500 text-blue-400 bg-blue-950/40", drop: "Superior Spec" },
            { tier: "LEGENDARY", color: "border-purple-500 text-purple-400 bg-purple-950/40", drop: "Raid Drops" },
            { tier: "EXOTIC", color: "border-[#FF9E00] text-[#FF9E00] bg-amber-950/40", drop: "Unique Intrinsic" },
          ].map((item, i) => (
            <div key={i} className={`p-4 rounded-xl border-2 space-y-1 ${item.color}`}>
              <span className="text-[10px] font-bold tracking-widest block">{item.tier}</span>
              <div className="text-xs text-white font-bold">{item.drop}</div>
            </div>
          ))}
        </div>

        {/* Exotic Weapon God Roll Inspector */}
        <div className="border border-amber-900/60 rounded-2xl bg-[#111218] p-6 space-y-4">
          <div className="flex justify-between items-center text-xs font-bold uppercase border-b border-neutral-800 pb-2">
            <span className="text-[#FF9E00]">EXOTIC HAND CANNON // SUNSHOT</span>
            <span className="text-emerald-400">STATUS: GOD ROLL PERKS</span>
          </div>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              {
                perk: "INTRINSIC PERK",
                name: "Sunburn",
                desc: "This weapon fires explosive rounds that highlight targets in solar thermal light and cause chain explosions.",
              },
              {
                perk: "TRAIT 01",
                name: "Sun Blast",
                desc: "Targets killed with Sunshot explode in Solar energy, igniting nearby combatants in a catastrophic chain reaction.",
              },
              {
                perk: "EXOTIC CATALYST",
                name: "Masterworked Range",
                desc: "Increases weapon range by +30 and stability by +20, allowing pinpoint precision at sniper rifle distances.",
              },
            ].map((p, i) => (
              <div key={i} className="p-4 bg-[#161822] border border-neutral-800 rounded-xl space-y-1">
                <span className="text-[10px] text-[#FF9E00] font-bold uppercase block">{p.perk}</span>
                <div className="text-sm font-bold text-white uppercase">{p.name}</div>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans pt-1">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>DESTINY ENGRAM PROTOCOL // POSTMASTER VAULT SYNC</span>
          <span>DISMANTLE FOR 4 LEGENDARY SHARDS</span>
        </footer>
      </div>
    </div>
  );
};
