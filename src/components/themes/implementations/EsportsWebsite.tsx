"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Swords, Trophy, Activity, Zap, Flame } from "lucide-react";

export const EsportsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#07080E] text-[#EDEAF8] font-mono selection:bg-[#8B5CF6] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#8B5CF6] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(139,92,246,0.6)]"
        >
          ← APPOSITORY // WORLDS-STAGE
        </a>
      )}

      {/* Arena spotlight laser beams */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#8B5CF6] rounded-3xl bg-[#0F111E] p-8 sm:p-14 space-y-6 shadow-[0_0_30px_rgba(139,92,246,0.2)] relative">
          <div className="flex justify-between items-center text-xs text-[#06B6D4] uppercase tracking-[0.3em] font-black border-b border-purple-900/40 pb-3">
            <span>WORLD CHAMPIONSHIP GRAND FINALS // BEST OF 5 · GAME 5</span>
            <span className="text-red-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              LIVE 4K BROADCAST
            </span>
          </div>

          <div className="flex justify-between items-center py-4">
            <div className="text-left">
              <span className="text-xs text-purple-400 font-bold uppercase block">BLUE SIDE</span>
              <div className="text-3xl sm:text-6xl font-black text-white">T1</div>
              <div className="text-xl sm:text-3xl font-mono text-[#06B6D4] font-black">2 WINS</div>
            </div>

            <div className="text-center px-4">
              <div className="text-2xl sm:text-5xl font-black text-yellow-400">VS</div>
              <span className="text-xs text-neutral-400 font-mono">MATCH TIME 32:44</span>
            </div>

            <div className="text-right">
              <span className="text-xs text-purple-400 font-bold uppercase block">RED SIDE</span>
              <div className="text-3xl sm:text-6xl font-black text-white">GEN.G</div>
              <div className="text-xl sm:text-3xl font-mono text-red-400 font-black">2 WINS</div>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-purple-200/70 leading-relaxed font-sans">
            Baron Nashor slain by Faker at 31:18. Dragon Soul point contested at Drake Pit. Gold differential +4,200 favoring Blue Side.
          </div>
        </header>

        {/* Live Match Telemetry Stats */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { stat: "FAKER", label: "Player MVP", sub: "Azir · 7/0/5 KDA" },
            { stat: "+4.2K GOLD", label: "Team Economy", sub: "Tower Lead: 7 - 3" },
            { stat: "3 DRAGONS", label: "Elemental Buff", sub: "Infernal Soul Point" },
            { stat: "1.2M VIEWERS", label: "Concurrent Peak", sub: "Twitch / YouTube / BiliBili" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0F111E] border border-purple-900/40 space-y-1">
              <span className="text-[10px] text-[#06B6D4] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.stat}</div>
              <div className="text-[10px] text-purple-300/60">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Live Killfeed Log */}
        <div className="border border-purple-900/40 rounded-2xl bg-[#0A0C14] p-6 space-y-3">
          <span className="text-xs text-[#06B6D4] uppercase tracking-wider block font-bold border-b border-neutral-800 pb-2">
            BROADCAST COMBAT KILLFEED
          </span>

          <div className="space-y-2 text-xs font-mono">
            <div className="flex justify-between items-center p-2 bg-[#121522] rounded border-l-4 border-cyan-400">
              <span className="text-cyan-300 font-bold">T1 Faker (Azir)</span>
              <span className="text-neutral-400">SHURIMA EMPEROR'S DIVIDE ➔</span>
              <span className="text-red-400 font-bold">GEN Chovy (Ahri)</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-[#121522] rounded border-l-4 border-cyan-400">
              <span className="text-cyan-300 font-bold">T1 Gumayusi (Varus)</span>
              <span className="text-neutral-400">PIERCING ARROW (SNIPE) ➔</span>
              <span className="text-red-400 font-bold">GEN Peyz (Kalista)</span>
            </div>
          </div>
        </div>

        <footer className="border-t border-purple-900/40 pt-6 flex flex-wrap justify-between text-xs text-purple-400/50 uppercase tracking-widest font-bold">
          <span>RIOT GAMES TOURNAMENT PROTOCOL API V4</span>
          <span>OFFICIAL SERVER PING: 7MS LAN STAGE</span>
        </footer>
      </div>
    </div>
  );
};
