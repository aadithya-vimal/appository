"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Swords, Shield, Wand2, Sparkles, Heart, Zap, Award } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const RetroRPGWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [bossHp, setBossHp] = useState(1420);
  const [playerHp, setPlayerHp] = useState(480);
  const [playerMp, setPlayerMp] = useState(95);
  const [battleLog, setBattleLog] = useState<string>("A ferocious VOID DRAGON emerges from the abyss!");
  const [actionAnimating, setActionAnimating] = useState(false);

  const handleAttack = () => {
    if (bossHp <= 0 || actionAnimating) return;
    setActionAnimating(true);
    const dmg = Math.floor(Math.random() * 240) + 180;
    setBossHp((hp) => Math.max(0, hp - dmg));
    setBattleLog(`CRITICAL HIT! Cloud swings Buster Sword for ${dmg} DMG!`);

    setTimeout(() => {
      if (bossHp - dmg > 0) {
        const enemyDmg = Math.floor(Math.random() * 60) + 30;
        setPlayerHp((hp) => Math.max(0, hp - enemyDmg));
        setBattleLog(`VOID DRAGON retaliates with Dark Breath for ${enemyDmg} DMG!`);
      } else {
        setBattleLog(`VICTORY! VOID DRAGON has been vanquished! Received 1,400 EXP!`);
      }
      setActionAnimating(false);
    }, 1200);
  };

  const handleMagic = () => {
    if (playerMp < 20 || bossHp <= 0 || actionAnimating) return;
    setActionAnimating(true);
    setPlayerMp((mp) => mp - 20);
    const dmg = Math.floor(Math.random() * 380) + 300;
    setBossHp((hp) => Math.max(0, hp - dmg));
    setBattleLog(`FIRAGA! A swirling vortex of flame scorches the dragon for ${dmg} DMG!`);

    setTimeout(() => {
      setActionAnimating(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050614] text-[#F3F4F6] font-mono selection:bg-[#3B82F6] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="16-bit-rpg" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* 16-bit Scanline Filter Simulation */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[size:100%_4px] pointer-events-none z-20" />

      {/* Floating Standalone Return Button */}

      {/* SNES Classic Dialogue & Battle Arena */}
      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Top Game Banner */}
        <header className="p-4 rounded-lg bg-[#001040] border-4 border-white shadow-[0_0_20px_rgba(59,130,246,0.5)] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-widest text-[#FBBF24] drop-shadow-[2px_2px_0px_#000]">
              CHRONO LEGENDS 16-BIT RPG
            </h1>
            <span className="text-[11px] text-white/80 font-bold">
              SUPER NINTENDO SYSTEM · AUDIO: S-SMP STEREO DSP · ACT III: THE END OF TIME
            </span>
          </div>

          <span className="px-3 py-1 bg-black border-2 border-[#FBBF24] text-[#FBBF24] text-xs font-bold uppercase">
            BATTLE ARENA
          </span>
        </header>

        {/* Turn-Based Battle Encounter Window */}
        <section className="relative p-6 sm:p-8 rounded-lg bg-gradient-to-b from-[#0B0F2A] to-[#040614] border-4 border-white shadow-2xl min-h-[320px] flex flex-col justify-between overflow-hidden">
          {/* Enemy Monster Boss Area */}
          <div className="flex flex-col items-center justify-center space-y-3 py-6">
            <div className={`relative transition-transform duration-200 ${actionAnimating ? "scale-90 rotate-3" : ""}`}>
              {/* Retro Pixel Art Wyrm Boss Avatar Simulation */}
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-gradient-to-tr from-[#6D28D9] to-[#EC4899] border-4 border-white shadow-[0_0_25px_rgba(236,72,153,0.6)] flex items-center justify-center text-white text-3xl font-black">
                👾
              </div>
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-black border border-white text-white text-[10px] font-bold uppercase whitespace-nowrap">
                VOID DRAGON · LV.65
              </span>
            </div>

            {/* Boss HP Bar */}
            <div className="w-64 space-y-1">
              <div className="flex justify-between text-[11px] font-bold text-rose-400">
                <span>BOSS HP</span>
                <span>{bossHp} / 2000</span>
              </div>
              <div className="w-full h-3 bg-black border-2 border-white rounded-xs overflow-hidden">
                <div
                  style={{ width: `${(bossHp / 2000) * 100}%` }}
                  className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* Battle Narrative Dialogue Box */}
          <div className="p-4 rounded bg-[#001040] border-2 border-white text-xs text-white font-bold leading-relaxed shadow-md">
            ▶ {battleLog}
          </div>
        </section>

        {/* Turn-Based Action Command Console & Party Stats Grid */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Party Stats (7 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-7"} p-4 rounded-lg bg-[#001040] border-4 border-white space-y-3`}>
            <span className="text-[10px] text-[#FBBF24] font-bold uppercase tracking-widest block border-b border-white/40 pb-1">
              ACTIVE PARTY STATUS
            </span>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-white/20 pb-1.5">
                <span className="font-black text-white">1. CLOUD (KNIGHT)</span>
                <span className="text-emerald-400 font-bold">HP: {playerHp}/520</span>
                <span className="text-cyan-400 font-bold">MP: {playerMp}/120</span>
                <span className="text-amber-300 font-bold">LV. 58</span>
              </div>

              <div className="flex items-center justify-between border-b border-white/20 pb-1.5 opacity-80">
                <span className="font-black text-white">2. MARLE (MAGE)</span>
                <span className="text-emerald-400 font-bold">HP: 340/340</span>
                <span className="text-cyan-400 font-bold">MP: 210/240</span>
                <span className="text-amber-300 font-bold">LV. 56</span>
              </div>

              <div className="flex items-center justify-between opacity-80">
                <span className="font-black text-white">3. FROG (PALADIN)</span>
                <span className="text-emerald-400 font-bold">HP: 490/510</span>
                <span className="text-cyan-400 font-bold">MP: 80/100</span>
                <span className="text-amber-300 font-bold">LV. 57</span>
              </div>
            </div>
          </div>

          {/* Action Menu (5 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-5"} p-4 rounded-lg bg-[#001040] border-4 border-white flex flex-col justify-between space-y-2`}>
            <span className="text-[10px] text-[#FBBF24] font-bold uppercase tracking-widest border-b border-white/40 pb-1">
              COMMAND ACTIONS
            </span>

            <div className={`grid gap-2 text-xs font-bold pt-1 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <button
                onClick={handleAttack}
                disabled={actionAnimating || bossHp <= 0}
                className="p-2.5 bg-black/50 border border-white hover:bg-white hover:text-black transition-colors rounded text-left"
              >
                ⚔ ATTACK
              </button>
              <button
                onClick={handleMagic}
                disabled={actionAnimating || bossHp <= 0 || playerMp < 20}
                className="p-2.5 bg-black/50 border border-white hover:bg-white hover:text-black transition-colors rounded text-left"
              >
                ✦ FIRAGA (20 MP)
              </button>
              <button
                onClick={() => {
                  setPlayerHp((hp) => Math.min(520, hp + 200));
                  setBattleLog("Cloud used ELIXIR! Restored 200 HP!");
                }}
                disabled={actionAnimating}
                className="p-2.5 bg-black/50 border border-white hover:bg-white hover:text-black transition-colors rounded text-left"
              >
                ⚗ ELIXIR
              </button>
              <button
                onClick={() => setBattleLog("Can't escape this legendary boss battle!")}
                className="p-2.5 bg-black/50 border border-white hover:bg-white hover:text-black transition-colors rounded text-left"
              >
                🏃 RUN
              </button>
            </div>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="16-bit-rpg" />
    </div>
  );
};
