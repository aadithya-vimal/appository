"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, Eye, ShieldAlert, Zap } from "lucide-react";

export const MatrixWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [pill, setPill] = useState<"red" | "blue" | null>("red");

  return (
    <div className="relative min-h-screen w-full bg-[#020702] text-[#00FF41] font-mono selection:bg-[#00FF41] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#00FF41] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,65,0.4)]"
        >
          ← APPOSITORY // THE-MATRIX
        </a>
      )}

      {/* Subtle green code stream simulation overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,65,0.03)_1px,transparent_1px)] bg-[size:100%_16px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-10">
        <header className="border border-[#00FF41]/40 p-8 rounded-2xl bg-[#041105]/80 space-y-4 shadow-[0_0_30px_rgba(0,255,65,0.15)]">
          <div className="flex justify-between items-center text-[10px] border-b border-[#00FF41]/30 pb-3">
            <span>OPERATOR CONSOLE // NEBUCHADNEZZAR</span>
            <span>SIGNAL: BROADCAST PIRATE CARRIER</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white shadow-[#00FF41]">
            Digital Matrix
          </h1>

          <p className="text-xs sm:text-sm text-[#00FF41]/80 max-w-xl leading-relaxed">
            Cascading rain cipher streams, neural interactive simulation override, anomalous code injections, and hardline patch extraction links.
          </p>

          {/* Pill choice interactive */}
          <div className="pt-2 flex items-center gap-4">
            <span className="text-xs font-bold text-white uppercase">CONSCIOUSNESS ANCHOR:</span>
            <button
              onClick={() => setPill("red")}
              className={`px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider transition-all ${
                pill === "red"
                  ? "bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.6)]"
                  : "bg-red-950/40 text-red-400 border border-red-800"
              }`}
            >
              RED PILL (TRUTH)
            </button>
            <button
              onClick={() => setPill("blue")}
              className={`px-4 py-1.5 rounded-full font-black text-xs uppercase tracking-wider transition-all ${
                pill === "blue"
                  ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.6)]"
                  : "bg-blue-950/40 text-blue-400 border border-blue-800"
              }`}
            >
              BLUE PILL (SIMULATION)
            </button>
          </div>
        </header>

        {/* Matrix Code Stream Columns */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Neural Construct",
              code: "01001001 01101110 01100110",
              desc: "Loading program providing weapon simulation, physical training routines, and zero-gravity martial kinematics.",
            },
            {
              title: "Agent Anomaly Filter",
              code: "AGENT_SMITH_REPLICATE_ERROR",
              desc: "Sentinel swarm telemetry detected entering Sector 12; emergency EMP capacitor charge initiated.",
            },
            {
              title: "Hardline Patch Jack",
              code: "TEL: 312-555-0149 [OPEN]",
              desc: "Direct rotary telephone line handshake providing instantaneous acoustic consciousness re-entry.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#041105] border border-[#00FF41]/30 space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold block">{item.code}</span>
              <h3 className="text-base font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-[#00FF41]/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#00FF41]/20 pt-4 flex flex-wrap justify-between text-xs text-[#00FF41]/60">
          <span>THE ONE HAS AWAKENED</span>
          <span>SYSTEM TRACE: 0.00% DETECTABILITY</span>
        </footer>
      </div>
    </div>
  );
};
