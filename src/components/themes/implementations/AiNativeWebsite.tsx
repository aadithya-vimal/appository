"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Bot, Sparkles, Cpu, Zap, Activity } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AiNativeWebsiteProps {
  isStandalone?: boolean;
}

export const AiNativeWebsite: React.FC<AiNativeWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeIntent, setActiveIntent] = useState("Architectural Synthesis");

  return (
    <div className="relative min-h-screen w-full bg-[#070913] text-[#F1F5F9] font-sans selection:bg-[#8B5CF6] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="ai-native" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[36px] bg-gradient-to-b from-[#151228] to-[#0A0B16] border-2 border-[#8B5CF6]/60 shadow-[0_0_40px_rgba(139,92,246,0.25)] space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#C084FC] font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-[#C084FC] animate-spin" />
            <span>CONTINUOUS COGNITIVE GENERATION · LIVING INTERFACE</span>
          </div>
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight text-white">
            Generative Intent
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Interfaces that do not exist until requested. Dynamic component self-assembly, conversational intent routing, and real-time layout morphing.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#111322] border border-[#8B5CF6]/30 space-y-2">
            <h3 className="font-bold text-white text-base">Self-Assembling</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">Components synthesized on demand to match user cognitive state.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111322] border border-[#8B5CF6]/30 space-y-2">
            <h3 className="font-bold text-white text-base">Streaming Feedback</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">Sub-second speculative token completion rendering before prompt finishes.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#111322] border border-[#8B5CF6]/30 space-y-2">
            <h3 className="font-bold text-white text-base">Multi-Agent State</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">Consensus trees maintaining consistent execution across concurrent swarms.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="ai-native" />
    </div>
  );
};
