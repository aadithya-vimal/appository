"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Swords, Shield, Trophy, Users, Award } from "lucide-react";

export const MmoWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0E0F14] text-[#E2E8F0] font-sans selection:bg-[#FF8000] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF8000] text-black text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(255,128,0,0.6)]"
        >
          ← APPOSITORY // MYTHIC-RAID
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#A335EE] rounded-3xl bg-[#161822] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#FF8000] uppercase tracking-[0.3em] font-bold border-b border-purple-900/50 pb-3">
            <span>MYTHIC GUILD PORTAL // REALM: ILLIDAN-US (HIGH POP)</span>
            <span className="text-purple-400">PROGRESSION: 9/9 MYTHIC CLEARED</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            World First Raid<br /><span className="text-[#FF8000]">Progression</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-light">
            Vault of the Incarnates cleared at world rank 1. Forty active mythic raiders, automated DKP loot council distributions, and synchronized Discord voice channels.
          </p>
        </header>

        {/* Guild Roster Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "RANK 1", label: "World Standing", sub: "Hall of Fame Guild" },
            { metric: "40 RAIDERS", label: "Main Roster", sub: "100% Attendance" },
            { metric: "524 ILVL", label: "Average Item Level", sub: "Mythic BiS Geared" },
            { metric: "148 PULLS", label: "Final Boss Wipes", sub: "Enrage: 0.2% Kill" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#161822] border border-purple-900/50 space-y-1">
              <span className="text-[10px] font-mono text-[#A335EE] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400 font-mono">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Raid Comp Breakdown */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              role: "2 TANKS // MAIN & OFF",
              comp: "Blood Death Knight & Prot Paladin",
              desc: "Immense physical mitigation, active death strike self-healing, and blessing of spellwarding raid saves.",
            },
            {
              role: "4 HEALERS // RESTORATION",
              comp: "Preservation Evoker & Disc Priest",
              desc: "Pre-shielding big burst damage ramps and rewind mechanics erasing 50% of recent raid-wide damage.",
            },
            {
              role: "14 DPS // MELEE & RANGED",
              comp: "Havoc DH, Fire Mage & Augmentation",
              desc: "Optimized lust burst window coordination dealing 18.4 million raid DPS during boss vulnerability phase.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#161822] border border-purple-900/50 space-y-2">
              <span className="text-[10px] font-mono text-[#FF8000] font-bold uppercase">{card.role}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.comp}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-900/50 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>RAID SCHEDULE: TUE/WED/THU 8:00PM - 12:00AM EST</span>
          <span>RECRUITMENT: OPEN FOR EXCEPTIONAL RANGE DPS</span>
        </footer>
      </div>
    </div>
  );
};
