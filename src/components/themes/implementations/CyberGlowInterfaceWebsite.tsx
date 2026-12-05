"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Cpu, Sparkles, Zap, Shield, Radio, Activity } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CyberGlowInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [syncRate, setSyncRate] = useState(98.4);

  return (
    <div className="relative min-h-screen w-full bg-[#050614] text-[#E0E7FF] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="cyber-glow" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Cybernetic neural HUD container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#00F0FF] bg-[#0A0D28] p-8 sm:p-14 space-y-6 shadow-[0_0_60px_rgba(0,240,255,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#00F0FF] uppercase tracking-[0.3em] font-black border-b border-cyan-950 pb-3">
            <span>SECTION 9 CYBERNETICS // OPTIC NERVE RETINAL HUD OVERLAY</span>
            <span className="text-[#FF007F] flex items-center gap-1">
              <Activity className="w-4 h-4 animate-pulse" />
              CYBERBRAIN LINK: SECURE
            </span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-white to-[#FF007F] drop-shadow-[0_0_30px_rgba(0,240,255,0.6)] leading-none">
                Neural HUD &amp;<br />Cyber Glow
              </h1>
              <p className="text-xs sm:text-sm text-cyan-200/80 max-w-md leading-relaxed font-sans pt-2">
                Direct neural socket telemetry rendering floating holographic user interfaces with soft outer photon bloom, multi-frequency target tracking, and sub-millisecond cognitive latency.
              </p>
            </div>

            {/* Neural Sync Gauge */}
            <div className="p-4 bg-[#0F143D] border border-[#00F0FF] rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase block">NEURAL SYNC RATIO</span>
              <div className="text-3xl font-black text-[#00F0FF] drop-shadow-[0_0_15px_#00F0FF]">{syncRate}%</div>
              <button
                onClick={() => setSyncRate((s) => (s >= 99.8 ? 94.2 : +(s + 1.4).toFixed(1)))}
                className="px-4 py-2 bg-[#FF007F] text-white font-bold text-xs uppercase rounded hover:bg-white hover:text-black transition-colors"
              >
                OVERCLOCK LINK
              </button>
            </div>
          </div>
        </header>

        {/* Cyber Telemetry HUD Channels */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "0.18 MS", label: "Synaptic Ping", sub: "Titanium Spinal Fiber" },
            { metric: "4.8 THZ", label: "Optic Bandwidth", sub: "Retinal Laser Projection" },
            { metric: "256-BIT", label: "Quantum Cipher", sub: "Ghost Defense Protocol" },
            { metric: "ACTIVE", label: "Therm-Optic Camo", sub: "Refractive Index 1.00" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0A0D28] border border-cyan-900/60 space-y-1 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Tactical Sub-Systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "BALLISTIC TRAJECTORY PREDICTOR",
              desc: "Calculating 3D projectile drop and windage vectors in real time, projecting holographic impact reticles directly over peripheral vision.",
            },
            {
              system: "BIOMETRIC ENEMY THREAT SCANNER",
              desc: "Infrared thermal pulse monitoring detecting synthetic heartbeats and concealed cybernetic weapon holsters through walls.",
            },
            {
              system: "GHOST DIVER DEFENSIVE BARRIER",
              desc: "Isolating cognitive memory sectors behind hardware airgaps to repel hostile military-grade hacking intrusions.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0A0D28] border border-cyan-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.system}</h3>
              <p className="text-xs text-cyan-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="cyber-glow" footerNote={"PUBLIC SECURITY SECTION 9 CYBER TACTICAL PROTOCOL STAND ALONE COMPLEX // ALL SYSTEMS NOMINAL"} />
    </div>
  );
};
