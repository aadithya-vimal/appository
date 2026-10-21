"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Crosshair, Zap, Compass, AlertTriangle } from "lucide-react";

export const TacticalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedTarget, setSelectedTarget] = useState(0);

  const targets = [
    { name: "Viper Infiltrator", range: "12m (Flanked)", hit: "92%", crit: "40%", status: "Exposed" },
    { name: "Muton Centurion", range: "24m (Full Cover)", hit: "55%", crit: "10%", status: "High Defense" },
    { name: "Sectopod Mech", range: "32m (No Cover)", hit: "78%", crit: "15%", status: "Heavy Armor 4" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#0B0F14] text-[#E0EAF4] font-mono selection:bg-[#10B981] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#10B981] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(16,185,129,0.5)]"
        >
          ← APPOSITORY // TACTICAL-GRID
        </a>
      )}

      {/* Grid crosshair coordinate lines */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-emerald-600/50 rounded-3xl bg-[#101720] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#10B981] uppercase tracking-[0.3em] font-black border-b border-emerald-900/40 pb-3">
            <span>SQUAD COMBAT INTERFACE // TURN-BASED GRID RESOLUTION</span>
            <span className="text-amber-400">ACTION POINTS: 2 / 2 AP AVAILABLE</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Line of Sight &amp;<br /><span className="text-[#10B981]">Overwatch</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Hex and square tile movement costs, flanking angle multipliers, full-cover concrete blast walls, reaction fire overwatch cones, and probabilistic shot calculations.
          </p>
        </header>

        {/* Target Acquisition HUD */}
        <div className="border border-emerald-900/40 rounded-3xl bg-[#101720] p-8 space-y-6">
          <div className="flex justify-between items-center text-xs text-[#10B981] uppercase tracking-wider font-bold border-b border-neutral-800 pb-3">
            <span>TARGET LOCK MATRIX // CHOOSE TARGET TO FIRE</span>
            <span>AMMO: 3 / 4 SHOTS REMAINING</span>
          </div>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {targets.map((t, i) => (
              <button
                key={i}
                onClick={() => setSelectedTarget(i)}
                className={`p-5 rounded-2xl text-left border-2 space-y-2 transition-all ${
                  selectedTarget === i
                    ? "border-[#10B981] bg-[#16232F] shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    : "border-slate-800 bg-[#121A24] hover:border-slate-600"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-base font-black text-white uppercase">{t.name}</span>
                  <span className="text-xs font-mono text-[#10B981] font-black">{t.hit} HIT</span>
                </div>
                <div className="text-xs text-slate-400">{t.range}</div>
                <div className="flex justify-between text-[11px] font-mono pt-2 border-t border-slate-700">
                  <span className="text-amber-400">CRIT: {t.crit}</span>
                  <span className="text-slate-400">{t.status}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tactical Command Options */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              action: "OVERWATCH CONE",
              cost: "Cost: 2 AP",
              desc: "Locks squad operative in defensive posture, automatically firing with +15 Aim at the first enemy moving through the cone.",
            },
            {
              action: "HUNK DOWN",
              cost: "Cost: 1 AP",
              desc: "Ducks tight behind high cover, granting +30 Defense against ranged shots and complete immunity to critical hits.",
            },
            {
              action: "RUN & GUN (ASSAULT)",
              cost: "Cooldown: 3 Turns",
              desc: "Allows operative to take a double-dash move action and still fire the magnetic shotgun on the same turn.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#101720] border border-slate-800 space-y-2">
              <span className="text-[10px] text-[#10B981] font-bold uppercase">{card.cost}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.action}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>RNG PROBABILITY ENGINE: UNSEEDED PSEUDORANDOM</span>
          <span>END TURN PROMPT READY</span>
        </footer>
      </div>
    </div>
  );
};
