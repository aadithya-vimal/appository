"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Atom, Zap, Orbit, Layers } from "lucide-react";

export const QuantumWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#04060E] text-[#DCE8FF] font-mono selection:bg-[#00F5FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#00F5FF] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,245,255,0.4)]"
        >
          ← APPOSITORY // QUANTUM
        </a>
      )}

      {/* Quantum probability cloud backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,245,255,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-cyan-900/40 rounded-3xl bg-[#090F22]/90 p-8 space-y-4 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-[10px] text-[#00F5FF] uppercase tracking-widest font-black border-b border-cyan-900/30 pb-3">
            <span>SUPERCONDUCTING TRANSMON QUBIT ARRAY // CRYOPROCESSOR V8</span>
            <span>CRYOSTAT STAGE: 14.8 MILLIKELVIN</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Quantum Computing
          </h1>

          <p className="text-xs sm:text-sm text-cyan-200/70 max-w-xl leading-relaxed font-light">
            Bloch sphere quantum state superposition, surface code fault-tolerant error correction, microwave pulse pulse-shaping, and quantum supremacy benchmarking.
          </p>
        </header>

        {/* Quantum Hardware Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "1,120 QUBITS", label: "Physical Transmons", sub: "Superconducting Niobium" },
            { metric: "99.98% 2Q", label: "Two-Qubit Gate Fidelity", sub: "Cross-Resonance Drive" },
            { metric: "148 μs", label: "Coherence Time (T1)", sub: "Energy Relaxation" },
            { metric: "15 mK", label: "Mixing Chamber Temp", sub: "Dilution Refrigeration" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#090F22] border border-cyan-900/30 space-y-1">
              <span className="text-[10px] text-[#00F5FF] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-cyan-300/60">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Quantum Circuit Gate Layout */}
        <div className="border border-cyan-900/30 rounded-2xl bg-[#090F22] p-6 space-y-4">
          <div className="text-xs text-[#00F5FF] font-bold uppercase border-b border-cyan-900/30 pb-2 flex justify-between">
            <span>QUANTUM CIRCUIT REGISTER // BELL STATE ENTANGLEMENT</span>
            <span>QASM 3.0 SPEC</span>
          </div>

          <div className="space-y-3 text-xs overflow-x-auto font-mono py-2">
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-cyan-400 font-bold">q[0] ─</span>
              <span className="px-2.5 py-1 bg-cyan-950 text-cyan-300 border border-cyan-500 rounded font-bold">H</span>
              <span>───■───</span>
              <span className="px-2.5 py-1 bg-purple-950 text-purple-300 border border-purple-500 rounded font-bold">RZ(π/4)</span>
              <span>───────[M]─</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-cyan-400 font-bold">q[1] ─</span>
              <span>───────</span>
              <span className="px-2.5 py-1 bg-pink-950 text-pink-300 border border-pink-500 rounded font-bold">X (⊕)</span>
              <span>───────</span>
              <span>───────[M]─</span>
            </div>
          </div>
        </div>

        <footer className="border-t border-cyan-900/30 pt-4 flex flex-wrap justify-between text-xs text-cyan-400/60 uppercase tracking-widest font-bold">
          <span>SUPERPOSITION PROBABILITY: |ψ⟩ = α|0⟩ + β|1⟩</span>
          <span>QUANTUM ADVANTAGE: DEMONSTRATED</span>
        </footer>
      </div>
    </div>
  );
};
