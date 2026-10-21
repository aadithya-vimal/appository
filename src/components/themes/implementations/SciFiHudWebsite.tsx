"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Crosshair, Shield, Navigation, Target } from "lucide-react";

export const SciFiHudWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [locked, setLocked] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#020907] text-[#00FF7F] font-mono selection:bg-[#00FF7F] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#00FF7F] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,127,0.5)]"
        >
          ← APPOSITORY // TACTICAL-HUD
        </a>
      )}

      {/* Cockpit HUD reticle lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,127,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="border-2 border-[#00FF7F]/40 rounded-2xl bg-[#051A10]/70 p-6 sm:p-8 space-y-3 shadow-[0_0_30px_rgba(0,255,127,0.15)]">
          <div className="flex justify-between items-center text-xs font-bold border-b border-[#00FF7F]/30 pb-3">
            <span>HELMET-MOUNTED DISPLAY SYSTEM // GEN-VI FIGHTER HUD</span>
            <span className="text-emerald-400 font-black">IFF: FRIENDLY 01</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Sci-Fi Combat HUD
          </h1>

          <p className="text-xs sm:text-sm text-[#00FF7F]/80 max-w-xl leading-relaxed">
            Pitch ladder attitude reference, airspeed vector knots, radar altitude barometric tape, and electro-optical target designation tracking boxes.
          </p>
        </header>

        {/* Tactical Crosshair Box */}
        <div className="border-2 border-[#00FF7F]/50 rounded-2xl p-8 bg-black/40 text-center relative space-y-4">
          <div className="w-20 h-20 mx-auto rounded-full border-2 border-dashed border-[#00FF7F] flex items-center justify-center animate-spin">
            <Target className="w-8 h-8 text-[#00FF7F]" />
          </div>

          <div className="text-xs font-black uppercase tracking-widest text-emerald-300">
            {locked ? "TARGET ACQUIRED // LOCK CONFIRMED [AIM-9X ARMED]" : "SEARCHING FOR AIRBORNE SIGNATURE"}
          </div>

          <div className="flex justify-center gap-6 text-xs text-[#00FF7F]/80 font-bold">
            <span>RANGE: 18.4 NM</span>
            <span>·</span>
            <span>CLOSING SPEED: 840 KTS</span>
            <span>·</span>
            <span>ASPECT: HOT</span>
          </div>
        </div>

        {/* Flight telemetry parameters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "MACH 1.84", label: "Airspeed", sub: "Supercruise Dry" },
            { metric: "48,200 FT", label: "Barometric Alt", sub: "Flight Level 480" },
            { metric: "+7.4 G", label: "Instantaneous G", sub: "G-Suit Active" },
            { metric: "12,400 LBS", label: "Bingo Fuel", sub: "Playtime: 42 Min" },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#051A10] border border-[#00FF7F]/30 space-y-1">
              <span className="text-[10px] uppercase tracking-wider block font-bold text-[#00FF7F]/70">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-[#00FF7F]/60">{item.sub}</div>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#00FF7F]/30 pt-4 flex flex-wrap justify-between text-xs text-[#00FF7F]/50 uppercase tracking-widest font-bold">
          <span>MASTER ARM: ARMED (SIMULATION MODE)</span>
          <span>EJECTION SEAT: ARMED &amp; SEQUENCED</span>
        </footer>
      </div>
    </div>
  );
};
