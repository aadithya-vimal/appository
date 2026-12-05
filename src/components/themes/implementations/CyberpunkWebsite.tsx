"use client";

import React, { useState } from "react";
import { Terminal, ShieldAlert, Cpu, Radio, Zap, AlertTriangle, Crosshair, Wifi } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CyberpunkWebsiteProps {
  isStandalone?: boolean;
}

export const CyberpunkWebsite: React.FC<CyberpunkWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [alarmActive, setAlarmActive] = useState(false);
  const [targetNode, setTargetNode] = useState("0x7F_KOWLOON_DECK");

  return (
    <div className="relative min-h-screen w-full bg-[#050508] text-[#00F0FF] font-mono selection:bg-[#FF0055] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="cyberpunk" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Scanline CRT Interference Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.02)_50%,rgba(0,0,0,0.6)_50%)] bg-[size:100%_4px] pointer-events-none z-10" />

      {/* Floating Standalone Return Button */}

      {/* Main Cyberdeck Frame */}
      <div className="max-w-6xl mx-auto space-y-8 relative z-20">
        {/* Top Warning Stripe */}
        <div className="h-2 w-full bg-[repeating-linear-gradient(45deg,#FF0055,#FF0055_10px,#050508_10px,#050508_20px)] border-t border-b border-[#FF0055]" />

        {/* HUD Deck Header */}
        <header className="p-4 sm:p-6 bg-[#0B0C14] border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.25)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#FF0055] flex items-center justify-center text-black font-black text-lg shadow-[0_0_15px_rgba(255,0,85,0.8)]">
              CP
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-widest uppercase text-white drop-shadow-[0_0_10px_#00F0FF]">
                CYBERPUNK // NEURAL DECK
              </h1>
              <span className="text-[11px] text-[#FF0055] font-bold tracking-wider">
                ICE BREAKER MATRIX • PROTOCOL 99.4
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAlarmActive(!alarmActive)}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                alarmActive
                  ? "bg-[#FF0055] text-black shadow-[0_0_20px_#FF0055] animate-pulse"
                  : "bg-[#050508] border border-[#FF0055] text-[#FF0055] hover:bg-[#FF0055]/20"
              }`}
            >
              <AlertTriangle className="w-4 h-4" />
              <span>{alarmActive ? "BREACH DETECTED" : "FIREWALL ARMED"}</span>
            </button>
          </div>
        </header>

        {/* Hero Combat Readout */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Main Terminal Viewport */}
          <div className={`${isMobileView ? "w-full" : "col-span-8"} p-6 sm:p-8 bg-[#0B0C14] border-2 border-[#FF0055] shadow-[0_0_30px_rgba(255,0,85,0.2)] space-y-6 relative overflow-hidden`}>
            <div className="flex items-center justify-between text-xs text-[#00F0FF] border-b border-[#00F0FF]/30 pb-2">
              <span className="flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-[#FF0055]" />
                <span>TARGET VECTOR: {targetNode}</span>
              </span>
              <span>GRID LATENCY: 0.04MS</span>
            </div>

            <h2 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-6xl"} font-black tracking-tight text-white uppercase leading-none drop-shadow-[0_0_15px_rgba(255,0,85,0.6)]`}>
              High Tech. <br />
              <span className="text-[#FF0055]">Low Life.</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-xl">
              Pitch-black substrate violently punctured by monochromatic laser neons. Angled chamfered borders, exposed telemetry coordinates, and dystopian visual density reject sanitized corporate minimalism.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button className="px-6 py-3 bg-[#00F0FF] hover:bg-white text-black font-black text-xs uppercase tracking-widest shadow-[0_0_20px_#00F0FF] transition-all">
                ENGAGE OVERDRIVE ↗
              </button>
              <button className="px-6 py-3 bg-[#050508] border border-[#00F0FF] hover:border-[#FF0055] text-[#00F0FF] hover:text-[#FF0055] font-black text-xs uppercase tracking-widest transition-all">
                BYPASS PROXY
              </button>
            </div>
          </div>

          {/* Right Telemetry Column */}
          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-6 bg-[#0B0C14] border-2 border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.15)] flex flex-col justify-between space-y-4`}>
            <div className="space-y-3">
              <span className="text-xs font-black uppercase text-[#FF0055] tracking-widest block border-b border-[#FF0055]/40 pb-1">
                SYSTEM TELEMETRY
              </span>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">CORPUS ID:</span>
                  <span className="text-[#00F0FF]">KOWLOON_09</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">ICE INTEGRITY:</span>
                  <span className="text-emerald-400">99.8% SOLID</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">RADIOACTIVE NEON:</span>
                  <span className="text-[#FF0055]">#FF0055 / #00F0FF</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">CONTRAST:</span>
                  <span className="text-yellow-400">MAXIMUM EXTREME</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-[#050508] border border-[#FF0055]/50 text-[11px] text-[#FF0055] font-bold">
              [ALERT]: Neural handshake stabilized. Do not disengage optic link without cold purge.
            </div>
          </div>
        </section>

        {/* 3 Cyberdeck Primitives */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-4 bg-[#0B0C14] border border-[#00F0FF] space-y-1">
            <span className="text-[10px] text-[#FF0055] font-black uppercase">DESIGN WEAPON 01</span>
            <h4 className="font-bold text-white text-sm">Radioactive Accent Contrast</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cyan and magenta luminescent frequencies cut through total dark mode backdrops.
            </p>
          </div>

          <div className="p-4 bg-[#0B0C14] border border-[#00F0FF] space-y-1">
            <span className="text-[10px] text-[#FF0055] font-black uppercase">DESIGN WEAPON 02</span>
            <h4 className="font-bold text-white text-sm">Hazard Stripe Framing</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Industrial caution yellow/pink diagonals communicate immediate tactical urgency.
            </p>
          </div>

          <div className="p-4 bg-[#0B0C14] border border-[#00F0FF] space-y-1">
            <span className="text-[10px] text-[#FF0055] font-black uppercase">DESIGN WEAPON 03</span>
            <h4 className="font-bold text-white text-sm">Monospace Telemetry Feed</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Diagnostic terminal data streams enforce technical credibility without decorative fluff.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="cyberpunk" />
    </div>
  );
};
