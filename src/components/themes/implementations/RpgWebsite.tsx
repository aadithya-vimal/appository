"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Sparkles, Heart, Sword } from "lucide-react";

export const RpgWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [diceRoll, setDiceRoll] = useState<number | null>(20);

  const rollD20 = () => {
    setDiceRoll(Math.floor(Math.random() * 20) + 1);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#EFE6D2] text-[#2B231D] font-serif selection:bg-[#9E2A2B] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#9E2A2B] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#2B231D] transition-all shadow-md border border-[#2B231D]"
        >
          ← APPOSITORY // TABLETOP-SHEET
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#2B231D] rounded-2xl bg-[#FAF4E6] p-8 sm:p-14 space-y-6 shadow-[8px_8px_0px_#2B231D]">
          <div className="flex justify-between items-center text-xs font-mono text-[#9E2A2B] uppercase tracking-widest font-black border-b-2 border-[#2B231D] pb-3">
            <span>TABLETOP ADVENTURER RECORD // 5TH EDITION OGL</span>
            <span>LEVEL 12 PALADIN // OATH OF DEVOTION</span>
          </div>

          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-[#2B231D]">
                Sir Kenneth of Dawn
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 font-sans mt-1">
                Human Paladin · Alignment: Lawful Good · Armor Class: 20 · Hit Points: 114 / 114
              </p>
            </div>

            {/* Interactive D20 Roller */}
            <div className="text-center p-4 bg-[#EFE6D2] border-2 border-[#2B231D] rounded-xl space-y-2">
              <button
                onClick={rollD20}
                className="px-4 py-2 bg-[#9E2A2B] text-white font-sans text-xs uppercase tracking-wider font-bold rounded shadow hover:bg-black transition-colors"
              >
                ROLL D20 DIE
              </button>
              <div className="text-3xl font-mono font-black text-[#2B231D]">
                {diceRoll === 20 ? "NAT 20!" : diceRoll ? `ROLL: ${diceRoll}` : "—"}
              </div>
            </div>
          </div>
        </header>

        {/* Ability Score Blocks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-3" : "grid-cols-6"}`}>
          {[
            { stat: "STR", score: 18, mod: "+4" },
            { stat: "DEX", score: 12, mod: "+1" },
            { stat: "CON", score: 16, mod: "+3" },
            { stat: "INT", score: 10, mod: "+0" },
            { stat: "WIS", score: 14, mod: "+2" },
            { stat: "CHA", score: 18, mod: "+4" },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#FAF4E6] border-2 border-[#2B231D] text-center space-y-1">
              <span className="text-[10px] font-sans text-[#9E2A2B] font-black tracking-widest block">
                {item.stat}
              </span>
              <div className="text-2xl font-black text-[#2B231D]">{item.mod}</div>
              <div className="text-[11px] font-mono text-neutral-500">{item.score}</div>
            </div>
          ))}
        </div>

        {/* Combat Attacks & Spells */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Sunblade Longsword",
              stat: "+8 to hit · 1d8+4 Radiant",
              desc: "A blade of pure luminous sunlight flashing with advantage against fiends and undead creatures.",
            },
            {
              title: "Divine Smite (Level 3)",
              stat: "4d8 Additional Radiant",
              desc: "Expending a spell slot upon a successful melee hit to infuse holy wrath into the enemy's heart.",
            },
            {
              title: "Aura of Protection",
              stat: "+4 to all Saving Throws",
              desc: "Allies within 10 feet gain a bonus equal to Charisma modifier on all saving throw defense rolls.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#FAF4E6] border-2 border-[#2B231D] space-y-2 shadow-sm">
              <span className="text-[10px] font-mono text-[#9E2A2B] font-bold uppercase block">{card.stat}</span>
              <h3 className="text-lg font-bold text-[#2B231D]">{card.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#2B231D] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-600 uppercase tracking-widest font-bold">
          <span>DUNGEON MASTER SANCTIONED COMPENDIUM</span>
          <span>MAY YOUR ROLLS ALWAYS BE NATURAL TWENTIES</span>
        </footer>
      </div>
    </div>
  );
};
