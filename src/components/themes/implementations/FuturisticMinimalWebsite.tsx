"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Rocket, Cpu, Globe, Star } from "lucide-react";

interface FuturisticMinimalWebsiteProps {
  isStandalone?: boolean;
}

export const FuturisticMinimalWebsite: React.FC<FuturisticMinimalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#060710] text-[#E2E8F0] font-sans selection:bg-[#818CF8] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a href="/" className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#818CF8]/20 backdrop-blur border border-[#818CF8]/40 text-[#818CF8] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#818CF8] hover:text-white transition-all">
          ← APPOSITORY // FUTURA-MIN
        </a>
      )}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-px bg-[#818CF8]/20" style={{ top: '33%' }} />
        <div className="absolute w-px h-full bg-[#818CF8]/10" style={{ left: '50%' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-12 pt-8">
        <header className="space-y-6 text-center">
          <span className="text-xs font-mono text-[#818CF8] uppercase tracking-[0.4em]">EPOCH 2075 · MINIMUM VIABLE CIVILIZATION</span>
          <h1 className="text-5xl sm:text-8xl font-thin tracking-tight text-white">
            Tomorrow, <em className="text-[#818CF8] not-italic font-light">Distilled</em>
          </h1>
          <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
            Post-material interfaces: no texture, no ornamentation—only precise typographic geometry and luminous spatial relationships.
          </p>
        </header>

        <div className={`grid gap-px bg-[#818CF8]/10 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { title: "Post-Material", desc: "Interface freed from physical metaphor—pure light and proportion." },
            { title: "Zero Chrome", desc: "No UI chrome. Context speaks; interface is invisible infrastructure." },
            { title: "Time Elasticity", desc: "Interaction pacing responsive to cognitive load and ambient tempo." }
          ].map((item, i) => (
            <div key={i} className="p-8 bg-[#060710] space-y-3">
              <h3 className="text-lg font-light text-white">{item.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
