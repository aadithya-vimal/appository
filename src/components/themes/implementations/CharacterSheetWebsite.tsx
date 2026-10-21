"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Sparkles, Sword, Award, Heart } from "lucide-react";

export const CharacterSheetWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [talentPoints, setTalentPoints] = useState(4);

  return (
    <div className="relative min-h-screen w-full bg-[#0D1017] text-[#E2E8F0] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#38BDF8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(56,189,248,0.5)]"
        >
          ← APPOSITORY // TALENT-EQUIP-SHEET
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 rounded-3xl bg-[#141A24] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#38BDF8] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>CHARACTER SPECIFICATION RECORD // LEVEL 85 JUGGERNAUT</span>
            <span className="text-amber-400">UNALLOCATED TALENTS: {talentPoints} POINTS</span>
          </div>

          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Juggernaut<br /><span className="text-[#38BDF8]">Marauder</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed font-sans pt-2">
                Specialized in maximum physical damage reduction, permanent endurance charges, unstoppable movement speed, and ground slam area devastation.
              </p>
            </div>

            {talentPoints > 0 && (
              <button
                onClick={() => setTalentPoints((p) => Math.max(0, p - 1))}
                className="px-5 py-2.5 bg-[#38BDF8] text-black font-black uppercase tracking-wider text-xs rounded hover:bg-white transition-colors"
              >
                ALLOCATE 1 TALENT POINT
              </button>
            )}
          </div>
        </header>

        {/* Paperdoll Equipment Slots */}
        <div className="border border-slate-700 rounded-2xl bg-[#10141D] p-6 space-y-4">
          <span className="text-xs text-[#38BDF8] uppercase tracking-wider block font-bold border-b border-slate-800 pb-2">
            PAPERDOLL EQUIPPED ARMOR &amp; WEAPON SLOTS
          </span>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              { slot: "HELMET", item: "Abyssus Ezomyte Peak", mod: "+42% Physical Melee Damage · Takes 40% Inc Damage" },
              { slot: "BODY ARMOUR", item: "Brass Dome Gladiator Plate", mod: "6,240 Armour Rating · +5% to All Max Resistances" },
              { slot: "MAIN HAND", item: "Tidebreaker Two-Hand Mace", mod: "680 Physical DPS · Supported by Level 20 Endurance" },
              { slot: "GLOVES", item: "Spiked Steel Grips", mod: "+16% Attack Speed · Intimidate Enemies on Hit" },
              { slot: "BOOTS", item: "Titan Greaves of the Wind", mod: "+35% Movement Speed · Cannot Be Slowed Below Base" },
              { slot: "AMULET", item: "Carnage Heart Agate", mod: "+1.8% Physical Attack Damage Leeched as Life" },
            ].map((gear, i) => (
              <div key={i} className="p-4 bg-[#151C28] border border-slate-800 rounded-xl space-y-1">
                <span className="text-[10px] text-amber-400 font-bold block">{gear.slot}</span>
                <div className="text-sm font-bold text-white uppercase">{gear.item}</div>
                <div className="text-[11px] text-slate-400 leading-normal pt-1 font-sans">{gear.mod}</div>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>CHARACTER ID: MARAUDER-8849-SSF</span>
          <span>PASSIVE SKILL TREE EXPANDED: 124 / 128 NODES</span>
        </footer>
      </div>
    </div>
  );
};
