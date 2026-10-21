"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Crosshair, Shield, Activity, Radio, Compass } from "lucide-react";

export const GameHudWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [shield, setShield] = useState(100);

  return (
    <div className="relative min-h-screen w-full bg-[#080B10] text-[#E0F2FE] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#00F0FF] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.6)]"
        >
          ← APPOSITORY // SPARTAN-VISOR-HUD
        </a>
      )}

      {/* Curved helmet visor overlay with scanlines */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-cyan-500/60 rounded-3xl bg-[#0D1522]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md relative">
          <div className="flex justify-between items-center text-xs text-[#00F0FF] uppercase tracking-[0.3em] font-black border-b border-cyan-900/50 pb-3">
            <span>MJOLNIR GEN3 POWERED ASSAULT VISOR // COMBAT DIAGNOSTICS</span>
            <span className="text-emerald-400">MOTION TRACKER: ACTIVE (25M RADAR)</span>
          </div>

          {/* Diegetic Shield Gauge */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase">
              <span className="text-cyan-300">ENERGY DEFLECTOR SHIELDS</span>
              <span className="text-cyan-300">{shield}% OPTIMAL</span>
            </div>
            <div className="w-full h-4 bg-cyan-950 rounded-full overflow-hidden border border-cyan-700/60 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-[#00F0FF] rounded-full transition-all duration-300 shadow-[0_0_15px_#00F0FF]"
                style={{ width: `${shield}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-end gap-4 pt-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Tactical Visor<br /><span className="text-[#00F0FF]">HUD Display</span>
              </h1>
              <p className="text-xs sm:text-sm text-cyan-200/70 max-w-md leading-relaxed font-sans pt-2">
                Real-time target rangefinding, thermal threat detection, smart-linked assault rifle round counter, and bio-monitor adrenaline regulation.
              </p>
            </div>

            <div className="text-right p-4 bg-[#09101C] border border-cyan-800/60 rounded-2xl space-y-1">
              <span className="text-[10px] text-cyan-400 uppercase font-bold block">MA40 ASSAULT RIFLE</span>
              <div className="text-4xl font-black text-white">32 <span className="text-lg text-cyan-400 font-normal">/ 288</span></div>
              <div className="text-[10px] text-neutral-400 font-sans">7.62×51mm Full Metal Jacket</div>
            </div>
          </div>
        </header>

        {/* Visor Peripheral Telemetry Sensors */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "OXYGEN SUPPLY", val: "100%", sub: "EVA Pressurized" },
            { label: "SUIT INTEGRITY", val: "98.4%", sub: "Titanium-A Nano" },
            { label: "AI COMPANION", val: "ONLINE", sub: "Cortana Neural Link" },
            { label: "GRAV SENSOR", val: "1.02 G", sub: "Ringworld Local" },
          ].map((sensor, i) => (
            <div key={i} className="p-4 rounded-xl bg-[#0D1522] border border-cyan-900/40 space-y-1">
              <span className="text-[10px] text-cyan-400 uppercase tracking-wider block font-bold">
                {sensor.label}
              </span>
              <div className="text-xl font-black text-white">{sensor.val}</div>
              <div className="text-[10px] text-cyan-300/60 font-sans">{sensor.sub}</div>
            </div>
          ))}
        </div>

        <footer className="border-t border-cyan-900/50 pt-6 flex flex-wrap justify-between text-xs text-cyan-400/50 uppercase tracking-widest font-bold">
          <span>UNSC FLEET COMMAND SPECIFICATION // SPARTAN-117</span>
          <span>WEAPON SMART-LINK SIGHT CALIBRATED</span>
        </footer>
      </div>
    </div>
  );
};
