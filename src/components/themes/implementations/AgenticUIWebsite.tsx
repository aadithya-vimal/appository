"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Bot, Cpu, Zap, Activity, ShieldCheck, Terminal, GitBranch } from "lucide-react";

interface AgenticUIWebsiteProps {
  isStandalone?: boolean;
}

export const AgenticUIWebsite: React.FC<AgenticUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [tokensPerSec, setTokensPerSec] = useState(192);

  return (
    <div className="relative min-h-screen w-full bg-[#050811] text-[#E0E7FF] font-mono selection:bg-[#6366F1] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black text-[#818CF8] border border-[#6366F1] text-xs font-bold uppercase tracking-wider hover:bg-[#6366F1] hover:text-white transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)]"
        >
          ← APPOSITORY // AGENT-CONSOLE
        </a>
      )}

      <div className="max-w-5xl mx-auto space-y-8">
        <header className="p-8 rounded-3xl bg-[#0B1021] border-2 border-[#6366F1] shadow-[0_0_35px_rgba(99,102,241,0.3)] space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#818CF8] uppercase tracking-widest">
            <Bot className="w-5 h-5 text-[#818CF8] animate-pulse" />
            <span>AUTONOMOUS AGENT ORCHESTRATION COCKPIT · v4.2</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase text-white tracking-tight">
            Agentic Synthesis Engine
          </h1>
          <p className="text-xs sm:text-sm text-indigo-200/80 max-w-xl leading-relaxed">
            Real-time multi-agent consensus, speculative execution trees, and dynamic self-assembling interface components.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 rounded-2xl bg-[#0B1021] border border-[#6366F1]/40 space-y-1">
            <span className="text-[10px] text-indigo-400 font-bold uppercase">REASONING VELOCITY</span>
            <div className="text-2xl font-bold text-white">{tokensPerSec} TOKENS/S</div>
            <p className="text-xs text-indigo-300">Speculative beam decoding active.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0B1021] border border-[#6366F1]/40 space-y-1">
            <span className="text-[10px] text-indigo-400 font-bold uppercase">TOOL VERIFICATION</span>
            <div className="text-2xl font-bold text-emerald-400">100% DETERMINISTIC</div>
            <p className="text-xs text-indigo-300">Formal verification sandbox passed.</p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0B1021] border border-[#6366F1]/40 space-y-1">
            <span className="text-[10px] text-indigo-400 font-bold uppercase">CONCURRENT SUBAGENTS</span>
            <div className="text-2xl font-bold text-[#818CF8]">8 ACTIVE</div>
            <p className="text-xs text-indigo-300">Tree-of-thought coordination.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
