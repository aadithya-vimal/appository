"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Crosshair, 
  Target, 
  Compass, 
  Activity, 
  Radio, 
  ShieldAlert, 
  Zap,
  Sliders,
  RotateCcw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface HudProps {
  isStandalone?: boolean;
}

export const TacticalAviationHeadsUpDisplayWebsite: React.FC<HudProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [pitch, setPitch] = useState(0);
  const [mach, setMach] = useState(2.14);
  const [altitude, setAltitude] = useState(38400);
  const [gForce, setGForce] = useState(4.2);
  const [targetLocked, setTargetLocked] = useState(true);
  const [heading, setHeading] = useState(184);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeading((h) => (h + 1) % 360);
      setPitch((p) => Math.sin(Date.now() / 1500) * 12);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative min-h-screen bg-[#040905] text-[#10b981] font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="hud" isStandalone={isStandalone} />
      <div id="hero">
      {/* HUD Frame */}
      <header className="border-b-2 border-emerald-500/40 bg-black/80 px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-6 w-6 border border-emerald-400 flex items-center justify-center font-bold text-xs animate-pulse">
            +
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest uppercase text-emerald-400">
              AV-HUD // GEN-5 TACTICAL FLIGHT SYSTEM
            </h1>
            <p className="text-[10px] text-emerald-600">COLLIMATED COMBAT OPTICAL PROJECTION</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-xs">
          <span className="flex items-center space-x-1">
            <Radio className="w-3.5 h-3.5 animate-ping" />
            <span className="text-emerald-400 font-bold">RADAR: ACTIVE (AESA)</span>
          </span>
          <span className="text-emerald-700">|</span>
          <span>MASTER ARM: <strong className="text-emerald-300">ENGAGED</strong></span>
        </div>
      </header>

      {/* Main HUD Optical Reticle Stage */}
      <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="relative border-2 border-emerald-500/50 bg-black/90 p-6 sm:p-10 rounded-2xl min-h-[480px] flex flex-col justify-between overflow-hidden shadow-[0_0_30px_rgba(16,185,129,0.15)]">
          {/* Compass Rose Header */}
          <div className="flex justify-between items-center text-xs border-b border-emerald-500/30 pb-3">
            <div>IAS: <strong className="text-white text-base">{(mach * 660).toFixed(0)} KTS</strong></div>
            <div className="text-center font-bold text-sm bg-emerald-950/60 border border-emerald-500/40 px-4 py-1 rounded">
              HDG: {heading.toString().padStart(3, "0")}° [S-SW]
            </div>
            <div>ALT: <strong className="text-white text-base">{altitude.toLocaleString()} FT</strong></div>
          </div>

          {/* Central Pitch Ladder & Bore Sight */}
          <div className="relative flex items-center justify-center my-auto py-12">
            {/* Bore Sight Dot */}
            <div className="absolute w-4 h-4 border-2 border-emerald-400 rounded-full flex items-center justify-center">
              <div className="w-1 h-1 bg-emerald-400 rounded-full" />
            </div>

            {/* Simulated Pitch Ladder */}
            <div 
              className="w-48 sm:w-64 space-y-8 transition-transform duration-100"
              style={{ transform: `rotate(${-pitch}deg)` }}
            >
              <div className="flex justify-between items-center text-[10px] text-emerald-400">
                <span>+10</span>
                <div className="w-16 border-t-2 border-emerald-400 border-dashed" />
                <div className="w-16 border-t-2 border-emerald-400 border-dashed" />
                <span>+10</span>
              </div>
              <div className="flex justify-between items-center text-xs text-emerald-300 font-bold">
                <span>-- 00 --</span>
                <div className="w-20 border-t-2 border-emerald-400" />
                <div className="w-20 border-t-2 border-emerald-400" />
                <span>-- 00 --</span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-emerald-400">
                <span>-10</span>
                <div className="w-16 border-t-2 border-emerald-400 border-dashed" />
                <div className="w-16 border-t-2 border-emerald-400 border-dashed" />
                <span>-10</span>
              </div>
            </div>

            {/* Target Reticle Box */}
            {targetLocked && (
              <div className="absolute right-1/4 top-1/4 border-2 border-dashed border-emerald-400 p-3 rounded text-center animate-pulse">
                <Target className="w-6 h-6 text-emerald-400 mx-auto" />
                <span className="text-[9px] font-bold mt-1 block">LOCK // TGT 04</span>
                <span className="text-[8px] text-emerald-600">RNG: 14.2 NM</span>
              </div>
            )}
          </div>

          {/* Bottom HUD Flight Telemetry */}
          <div className="flex flex-wrap justify-between items-end border-t border-emerald-500/30 pt-4 text-xs gap-3">
            <div>
              <span className="text-[10px] text-emerald-700">MACH NUMBER</span>
              <div className="text-xl font-black text-white">M {mach}</div>
            </div>
            <div>
              <span className="text-[10px] text-emerald-700">G-LOAD</span>
              <div className="text-xl font-black text-emerald-400">+{gForce} G</div>
            </div>
            <div>
              <span className="text-[10px] text-emerald-700">ALPHA (AOA)</span>
              <div className="text-xl font-black text-white">12.4°</div>
            </div>
            <div>
              <span className="text-[10px] text-emerald-700">WEAPON STORE</span>
              <div className="text-sm font-bold text-emerald-400">4x AIM-120D • 2x AIM-9X</div>
            </div>
          </div>
        </div>

        {/* Interactive Flight Simulation Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-emerald-500/40 bg-black/60 p-4 rounded-xl text-xs">
          <div>
            <div className="flex justify-between mb-1">
              <span>MACH VELOCITY:</span>
              <span className="font-bold text-white">{mach}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.05"
              value={mach}
              onChange={(e) => setMach(Number(e.target.value))}
              className="w-full accent-emerald-400 bg-neutral-900 h-1.5 rounded cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1">
              <span>ALTITUDE:</span>
              <span className="font-bold text-white">{altitude} FT</span>
            </div>
            <input
              type="range"
              min="1000"
              max="65000"
              step="500"
              value={altitude}
              onChange={(e) => setAltitude(Number(e.target.value))}
              className="w-full accent-emerald-400 bg-neutral-900 h-1.5 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-end">
            <button
              onClick={() => setTargetLocked(!targetLocked)}
              className={`px-4 py-2 border font-bold uppercase rounded transition-all ${
                targetLocked ? "bg-emerald-500 text-black border-emerald-400" : "bg-neutral-900 text-emerald-500 border-neutral-800"
              }`}
            >
              TARGET LOCK: {targetLocked ? "ENGAGED" : "SEARCHING"}
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="hud" footerNote={"AV-HUD COMBAT FLIGHT OPTICAL INTERFACE // MIL-STD-1787C COMPLIANT"} />
    </div>
  );
};
