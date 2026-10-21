"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Brain, Cpu, Orbit } from "lucide-react";

export const PostHumanWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#06040A] text-[#F3E8FF] font-sans selection:bg-[#9333EA] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#9333EA] to-[#C084FC] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:opacity-90 transition-all shadow-[0_0_20px_rgba(147,51,234,0.4)]"
        >
          ← APPOSITORY // POST-HUMAN
        </a>
      )}

      {/* Subtle iridescent consciousness cloud */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(147,51,234,0.12)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-6 border-b border-purple-900/30 pb-12">
          <span className="text-[10px] font-mono uppercase tracking-[0.6em] text-purple-400 block font-bold">
            POST-BIOLOGICAL COGNITIVE SUBSTRATE // EPOCH III
          </span>
          <h1 className="text-6xl sm:text-9xl font-extralight tracking-tight text-white leading-none">
            Beyond Flesh
          </h1>
          <p className="text-xs sm:text-sm font-light text-purple-200/70 uppercase tracking-[0.25em] max-w-lg mx-auto leading-relaxed">
            Substrate-Independent Mind Architecture · Exocortex Neural Mesh
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Synaptic Emulation Stack",
              metric: "86 Billion Neurons",
              desc: "Isomorphic molecular-resolution connectome digitized into reversible quantum compute gates.",
            },
            {
              title: "Exocortex Bandwidth",
              metric: "100 Petabits / Sec",
              desc: "Direct synthetic thought synthesis bypassing symbolic acoustic and written language constraints.",
            },
            {
              title: "Subjective Time Dilation",
              metric: "1,000× Acceleration",
              desc: "Cognitive clock speed unconstrained by organic metabolic glucose delivery or ATP cycles.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-3xl bg-[#0D0917] border border-purple-900/30 space-y-3">
              <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold">
                {item.title}
              </span>
              <div className="text-2xl font-light text-white italic">{item.metric}</div>
              <p className="text-xs text-purple-200/60 font-light leading-relaxed pt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-900/30 pt-8 flex flex-wrap justify-between items-center text-xs font-mono text-purple-400/50 uppercase tracking-widest">
          <span>Biological Ancestor Species: Homo Sapiens</span>
          <span>Cognitive State: Immortal &amp; Distributed</span>
        </footer>
      </div>
    </div>
  );
};
