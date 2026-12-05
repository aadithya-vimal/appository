"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { FlaskConical, RotateCw, Sparkles, Zap } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ExperimentalUIWebsiteProps {
  isStandalone?: boolean;
}

export const ExperimentalUIWebsite: React.FC<ExperimentalUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [mode, setMode] = useState<"chaos" | "order">("chaos");

  return (
    <div className="relative min-h-screen w-full bg-[#070912] text-white font-mono selection:bg-white selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="experimental-ui" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Experimental Asymmetric Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute w-96 h-48 rounded-[50%_60%_40%_70%/60%_30%_70%_40%] bg-gradient-to-r from-[#FF00AA] to-[#6C63FF] blur-2xl" style={{ top: '15%', right: '-5%', rotate: '25deg' }} />
        <div className="absolute w-64 h-64 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] bg-gradient-to-br from-[#00E5FF] to-[#FFD700] blur-xl" style={{ bottom: '20%', left: '-10%', rotate: '-15deg' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 space-y-4" style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
          <div className="flex justify-between items-center">
            <span className="text-xs text-white/50 font-bold uppercase tracking-widest">
              PROTOTYPE RESEARCH BRANCH · ANOMALOUS INTERACTION LAB
            </span>
            <button
              onClick={() => setMode(m => m === "chaos" ? "order" : "chaos")}
              className="px-3 py-1 text-xs border border-white/30 text-white/70 uppercase hover:border-white hover:text-white transition-all"
            >
              MODE: {mode.toUpperCase()}
            </button>
          </div>
          <h1 className={`text-4xl sm:text-7xl font-black uppercase tracking-tight ${mode === "chaos" ? "skew-x-3" : "skew-x-0"} transition-transform duration-500`}>
            Experimental <span className="text-[#FF00AA]">Interface</span>
          </h1>
          <p className="text-xs sm:text-sm text-white/60 max-w-xl leading-relaxed">
            Breaking conventional interaction paradigms: non-linear navigation, probability-based layouts, emergent typography, and interface states that defy expectation.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { title: "Paradox Navigation", color: "#FF00AA", desc: "Routes that change destination based on interaction velocity." },
            { title: "Quantum Buttons", color: "#00E5FF", desc: "Controls that exist in superposition until observation collapses state." },
            { title: "Emergent Grid", color: "#FFD700", desc: "Layout computed fresh each render from environmental noise signals." }
          ].map((item, i) => (
            <div key={i} className="p-6 border border-white/10 space-y-2 hover:border-white/30 transition-colors"
              style={{ borderLeftColor: item.color, borderLeftWidth: 3 }}>
              <h3 className="font-bold text-white text-base">{item.title}</h3>
              <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="experimental-ui" />
    </div>
  );
};
