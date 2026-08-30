"use client";

import React, { useState } from "react";
import { Swords, Shield, Heart, Zap, Crosshair, Award, Flame, ChevronRight, Radio } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface GamingThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const GamingThemeWebsite: React.FC<GamingThemeWebsiteProps> = ({
  themeName = "Gaming Interface",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [health, setHealth] = useState(82);
  const [shield, setShield] = useState(65);
  const [equippedSlot, setEquippedSlot] = useState(1);

  const inventory = [
    { id: 1, name: "Plasma Railgun", tier: "Mythic", power: "940 DPS", color: "border-amber-500" },
    { id: 2, name: "Kinetic Aegis", tier: "Legendary", power: "+450 DEF", color: "border-purple-500" },
    { id: 3, name: "Chrono Stride", tier: "Epic", power: "+35% SPD", color: "border-cyan-500" },
    { id: 4, name: "Nano Injector", tier: "Rare", power: "+80 HP/s", color: "border-emerald-500" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#07050F] text-[#F3E8FF] font-sans selection:bg-[#8B5CF6] selection:text-white overflow-x-hidden text-left p-4 sm:p-8">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-1.5 bg-[#170E2E] border-2 border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white text-[#C084FC] text-xs font-black uppercase tracking-wider rounded transition-all shadow-[0_0_15px_rgba(139,92,246,0.4)]"
        >
          ← APPOSITORY // LEAVE LOBBY
        </a>
      )}

      {/* Cyber Gaming HUD Frame */}
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Match HUD Bar */}
        <header className="p-4 rounded-xl bg-[#120B24] border-2 border-[#8B5CF6]/50 shadow-[0_0_25px_rgba(139,92,246,0.2)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#8B5CF6] to-[#EAB308] rounded flex items-center justify-center text-black font-black text-lg shadow-[0_0_15px_rgba(234,179,8,0.5)]">
              <Swords className="w-5 h-5 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-wider text-white">
                {themeName} // CYBER ARENA
              </h1>
              <span className="text-[10px] font-mono text-[#C084FC] font-bold tracking-widest">
                RANK: GRANDMASTER #42 • MATCH ID: 0x9F_STORM
              </span>
            </div>
          </div>

          {/* Health & Shield HUD Gauges */}
          <div className="flex items-center gap-6 text-xs font-mono">
            <div className="space-y-1">
              <div className="flex justify-between font-bold text-rose-400 text-[11px]">
                <span className="flex items-center gap-1"><Heart className="w-3 h-3 fill-current" /> HP</span>
                <span>{health} / 100</span>
              </div>
              <div className="w-32 h-2.5 bg-[#1F1238] rounded-full overflow-hidden border border-rose-500/40">
                <div style={{ width: `${health}%` }} className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-bold text-cyan-400 text-[11px]">
                <span className="flex items-center gap-1"><Shield className="w-3 h-3 fill-current" /> SHIELD</span>
                <span>{shield} / 100</span>
              </div>
              <div className="w-32 h-2.5 bg-[#1F1238] rounded-full overflow-hidden border border-cyan-500/40">
                <div style={{ width: `${shield}%` }} className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full" />
              </div>
            </div>
          </div>
        </header>

        {/* Combat Hero Banner */}
        <section className={`p-6 sm:p-8 rounded-2xl bg-[#120B24] border-2 border-[#EAB308]/60 shadow-[0_0_30px_rgba(234,179,8,0.15)] grid gap-6 items-center ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4`}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#EAB308]/15 border border-[#EAB308]/40 text-xs font-bold text-[#EAB308] uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>OVERCLOCK ACTIVE • COMBAT MULTIPLIER 2.4X</span>
            </div>

            <h2 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-5xl"} font-black uppercase text-white tracking-tight leading-tight drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]`}>
              Tactical High-Velocity Interface.
            </h2>

            <p className="text-xs sm:text-sm text-purple-200 font-medium leading-relaxed max-w-xl">
              Angular polygon HUD containers, saturated neon telemetry, high-contrast loadout slots, and low-latency feedback. Designed for high-stress esports execution and instant decision reflex.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button className="px-6 py-3 bg-[#EAB308] hover:bg-white text-black font-black text-xs uppercase tracking-widest rounded shadow-[0_0_20px_rgba(234,179,8,0.5)] transition-all">
                DEPLOY LOADOUT ↗
              </button>
              <button className="px-6 py-3 bg-[#1F1238] border border-[#8B5CF6] hover:bg-[#8B5CF6]/30 text-white font-bold text-xs uppercase tracking-widest rounded transition-all">
                INSPECT TELEMETRY
              </button>
            </div>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-4 rounded-xl bg-[#0B0617] border border-[#8B5CF6]/40 space-y-3`}>
            <span className="text-xs font-mono font-bold text-[#EAB308] uppercase tracking-wider block border-b border-[#8B5CF6]/30 pb-1">
              LIVE COMBAT FEED
            </span>
            <div className="space-y-1.5 text-xs font-mono text-purple-300">
              <div>[00:14.2] KINETIC VOLLEY FIRED</div>
              <div>[00:14.8] DIRECT HIT // 340 DAMAGE</div>
              <div className="text-emerald-400 font-bold">[00:15.1] OBJECTIVE SECURED</div>
            </div>
          </div>
        </section>

        {/* Loadout Inventory Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono font-bold uppercase text-[#C084FC]">
            <span>EQUIPPED INVENTORY SLOTS</span>
            <span>4 / 4 SLOTS ACTIVE</span>
          </div>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-4"}`}>
            {inventory.map((item) => (
              <div
                key={item.id}
                onClick={() => setEquippedSlot(item.id)}
                className={`p-4 rounded-xl bg-[#120B24] border-2 transition-all cursor-pointer ${item.color} ${
                  equippedSlot === item.id ? "shadow-[0_0_20px_rgba(139,92,246,0.6)] scale-[1.02]" : "hover:scale-105"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                  <span className="text-amber-400 font-bold uppercase">{item.tier}</span>
                  <Crosshair className="w-3.5 h-3.5 text-purple-400" />
                </div>
                <h4 className="font-black text-sm text-white uppercase">{item.name}</h4>
                <div className="text-xs font-mono text-cyan-300 mt-2 font-bold">{item.power}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
