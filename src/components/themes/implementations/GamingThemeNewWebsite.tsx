"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Swords, Shield, Heart, Trophy, Zap } from "lucide-react";

interface GamingThemeNewWebsiteProps {
  isStandalone?: boolean;
}

export const GamingThemeNewWebsite: React.FC<GamingThemeNewWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [hp, setHp] = useState(88);

  return (
    <div className="relative min-h-screen w-full bg-[#0B061A] text-[#F3E8FF] font-mono selection:bg-[#A855F7] selection:text-white overflow-x-hidden text-left p-4 sm:p-8">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#A855F7] border border-[#A855F7] text-xs font-bold uppercase tracking-wider hover:bg-[#A855F7] hover:text-black transition-all shadow-[0_0_15px_#A855F7]"
        >
          ← APPOSITORY // ESPORTS-HUD
        </a>
      )}

      <div className="max-w-5xl mx-auto space-y-6">
        <header className="p-6 rounded-2xl bg-[#170C36] border-2 border-[#A855F7] shadow-[0_0_35px_rgba(168,85,247,0.3)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-[#EAB308] animate-bounce" />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#A855F7] text-black text-[10px] font-black uppercase rounded">ROUND 14 / 24</span>
                <h1 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                  GLOBAL INVITATIONAL · TOURNAMENT ARENA
                </h1>
              </div>
              <span className="text-xs text-[#C084FC]">MATCH STATS: 12 KILLS · 2 DEATHS · 8 ASSISTS · MVP ACTIVE</span>
            </div>
          </div>

          <div className="p-3 bg-black border border-[#A855F7] rounded-lg flex items-center gap-3">
            <Heart className="w-6 h-6 text-red-500 fill-current animate-pulse" />
            <div>
              <span className="text-[10px] text-neutral-400 block uppercase">SHIELD / HEALTH</span>
              <span className="text-xl font-black text-white">{hp} / 100 HP</span>
            </div>
          </div>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 rounded-xl bg-[#170C36] border border-[#A855F7]/40 space-y-1">
            <span className="text-[10px] text-[#A855F7] font-bold uppercase">ULTIMATE ABILITY</span>
            <div className="text-2xl font-bold text-white">READY (100%)</div>
            <p className="text-xs text-purple-200/80">Electromagnetic EMP discharge charged.</p>
          </div>
          <div className="p-5 rounded-xl bg-[#170C36] border border-[#A855F7]/40 space-y-1">
            <span className="text-[10px] text-[#A855F7] font-bold uppercase">TEAM ECONOMY</span>
            <div className="text-2xl font-bold text-emerald-400">$16,400</div>
            <p className="text-xs text-purple-200/80">Full buy available next round.</p>
          </div>
          <div className="p-5 rounded-xl bg-[#170C36] border border-[#A855F7]/40 space-y-1">
            <span className="text-[10px] text-[#A855F7] font-bold uppercase">TICK RATE</span>
            <div className="text-2xl font-bold text-sky-400">128 HZ</div>
            <p className="text-xs text-purple-200/80">Sub-millisecond server interpolation.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
