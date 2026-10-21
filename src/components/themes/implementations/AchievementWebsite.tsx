"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Trophy, Award, Sparkles, CheckCircle2 } from "lucide-react";

export const AchievementWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0C10] text-[#EDEAF5] font-sans selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(245,158,11,0.6)]"
        >
          ← APPOSITORY // PLATINUM-TROPHY
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Popped Trophy Unlocked Notification Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-[#1E2433] to-[#141824] border-2 border-[#F59E0B] shadow-[0_0_30px_rgba(245,158,11,0.3)] flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center shadow-lg shrink-0">
            <Trophy className="w-8 h-8 text-black" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B] font-black block">
              TROPHY UNLOCKED! // ULTRA RARE (0.4% PLAYERS)
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white">It Can't Be For Nothing</h2>
            <p className="text-xs text-neutral-300 font-light">Collect all other 52 trophies across the campaign journey.</p>
          </div>
        </div>

        <header className="border border-slate-700 rounded-3xl bg-[#121620] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-mono text-slate-400 uppercase tracking-[0.3em] font-bold border-b border-slate-800 pb-3">
            <span>NETWORK PROFILE // GAMER TIER: LEVEL 482 (MASTER)</span>
            <span className="text-[#F59E0B]">COMPLETION RATE: 100% PLATINUM</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Platinum Trophy &amp;<br /><span className="text-[#F59E0B]">100% Cleared</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-light">
            Every collectible discovered, every optional secret boss conquered on Nightmare difficulty, speedrun benchmarks shattered, and the coveted Platinum icon earned.
          </p>
        </header>

        {/* Trophy Case Breakdown */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { tier: "PLATINUM", count: "48", color: "text-cyan-300", desc: "100% Completion" },
            { tier: "GOLD", count: "192", color: "text-amber-400", desc: "Hard Mode Feats" },
            { tier: "SILVER", count: "580", color: "text-slate-300", desc: "Collectibles & Quests" },
            { tier: "BRONZE", count: "1,840", color: "text-amber-700", desc: "Story Milestones" },
          ].map((trophy, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#121620] border border-slate-800 space-y-1">
              <span className={`text-[10px] font-mono font-bold uppercase tracking-wider block ${trophy.color}`}>
                {trophy.tier}
              </span>
              <div className="text-3xl font-black text-white">{trophy.count}</div>
              <div className="text-[10px] text-neutral-500">{trophy.desc}</div>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>CONSOLE GAMER TAG: VANGUARD_ZERO · SYNCED TO CLOUD</span>
          <span>TROPHY POP AUDIO EFFECT: CHIME ACTIVE</span>
        </footer>
      </div>
    </div>
  );
};
