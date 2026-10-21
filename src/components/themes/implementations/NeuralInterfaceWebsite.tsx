"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Brain, Activity, Zap, Radio, Sliders } from "lucide-react";

export const NeuralInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [band, setBand] = useState<"gamma" | "alpha" | "theta">("gamma");

  return (
    <div className="relative min-h-screen w-full bg-[#080511] text-[#E9D5FF] font-mono selection:bg-[#A855F7] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#A855F7] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)]"
        >
          ← APPOSITORY // BCI-NEURAL
        </a>
      )}

      {/* Synaptic wave glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(168,85,247,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="border border-purple-900/50 rounded-2xl bg-[#110A24] p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-purple-900/30 pb-3">
            <span className="text-xs text-[#C084FC] font-bold uppercase tracking-widest flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#A855F7]" /> INTRACORTICAL BCI TELEMETRY // 1,024 PROBES
            </span>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              SYNAPTIC IMPEDANCE: 3.4 KΩ (OPTIMAL)
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-end gap-4">
            <div>
              <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
                Neural Interface
              </h1>
              <p className="text-xs sm:text-sm text-purple-200/70 max-w-lg leading-relaxed mt-1">
                Real-time motor cortex trajectory spike decoding, high-density local field potentials, and synthetic tactile sensory feedback loops.
              </p>
            </div>

            <div className="flex gap-2">
              {(["gamma", "alpha", "theta"] as const).map((b) => (
                <button
                  key={b}
                  onClick={() => setBand(b)}
                  className={`px-3 py-1 rounded text-xs font-bold uppercase transition-colors ${
                    band === b
                      ? "bg-[#A855F7] text-black"
                      : "bg-[#1B1133] text-purple-300 border border-purple-800 hover:border-purple-600"
                  }`}
                >
                  {b} BAND
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Live Neural Waveform Simulation */}
        <div className="border border-purple-900/40 rounded-xl bg-[#0E071F] p-6 space-y-3">
          <div className="flex justify-between items-center text-xs text-purple-300 border-b border-purple-900/30 pb-2">
            <span>ELECTROCORTICOGRAPHY // 64-CHANNEL ARRAY</span>
            <span>BAND FREQ: {band === "gamma" ? "40 — 80 Hz" : band === "alpha" ? "8 — 12 Hz" : "4 — 8 Hz"}</span>
          </div>

          <div className="h-24 flex items-center justify-between gap-1 overflow-hidden px-2">
            {Array.from({ length: 48 }).map((_, idx) => {
              const h = Math.max(12, Math.sin(idx * 0.4) * 40 + Math.cos(idx * 0.8) * 30 + 45);
              return (
                <div
                  key={idx}
                  className="w-1.5 rounded-full bg-gradient-to-t from-purple-600 to-cyan-400"
                  style={{ height: `${h}%` }}
                />
              );
            })}
          </div>
        </div>

        {/* Decoder parameters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "128 BPS", label: "Typing Bitrate", sub: "Thought-to-Text Speech" },
            { metric: "1.4 MS", label: "Spike Latency", sub: "Kalman Filter Decoder" },
            { metric: "99.4%", label: "Intent Classification", sub: "12-Degree Freedom Arm" },
            { metric: "14.2 μW", label: "ASIC Power Draw", sub: "Sub-Cranial Heat Dissipation" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#110A24] border border-purple-900/30 space-y-1">
              <span className="text-[10px] text-purple-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300/60">{item.sub}</div>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-900/30 pt-4 flex flex-wrap justify-between text-xs text-purple-400/50 uppercase tracking-widest font-bold">
          <span>NEURAL ENCODING PROTOCOL: BRAINGATE V5 COMPATIBLE</span>
          <span>SUBJECT CONSENT: BI-DIRECTIONAL ATTUNEMENT VALIDATED</span>
        </footer>
      </div>
    </div>
  );
};
