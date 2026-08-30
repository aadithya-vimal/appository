"use client";

import React, { useState } from "react";
import { Sparkles, Bot, ArrowRight, Cpu, GitFork, Check, Play, Pause, Activity } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface AgenticThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const AgenticThemeWebsite: React.FC<AgenticThemeWebsiteProps> = ({
  themeName = "Agentic UI",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [isRunning, setIsRunning] = useState(true);

  const agentStreams = [
    { name: "Researcher-Agent", task: "Synthesizing cross-domain visual tokens", status: "Active", time: "12ms" },
    { name: "Compiler-Agent", task: "Verifying CSS containment boundaries", status: "Idle", time: "0.2ms" },
    { name: "Verifier-Agent", task: "Checking WCAG AAA color contrast rules", status: "Resolved", time: "4ms" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#0A0D14] text-[#E2E8F0] font-sans selection:bg-purple-500 selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#111625] border border-[#1E293B] hover:border-purple-500 text-purple-300 text-xs font-mono rounded-lg transition-all"
        >
          ← Appository
        </a>
      )}

      <div className="max-w-5xl mx-auto space-y-10">
        {/* Living Header */}
        <header className="p-4 sm:p-5 rounded-2xl bg-[#111625] border border-[#1E293B] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white tracking-tight">{themeName}</h1>
              <span className="text-xs text-purple-400/80 font-mono">Autonomous Living Canvas v3.4</span>
            </div>
          </div>

          <button
            onClick={() => setIsRunning(!isRunning)}
            className="px-3.5 py-1.5 rounded-lg bg-[#1E293B] hover:bg-purple-600/30 border border-[#334155] text-xs font-mono text-purple-300 flex items-center gap-1.5 transition-colors"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? "STREAMING" : "PAUSED"}</span>
          </button>
        </header>

        {/* Dynamic Canvas Node Stream */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"}`}>
          {agentStreams.map((agent, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#111625] border border-[#1E293B] space-y-3 hover:border-purple-500/40 transition-colors">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-purple-400 font-bold">{agent.name}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  {agent.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{agent.task}</p>
              <div className="pt-2 border-t border-[#1E293B] flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>EXEC LATENCY</span>
                <span className="text-slate-400">{agent.time}</span>
              </div>
            </div>
          ))}
        </section>

        {/* Thought Tree Visualizer */}
        <section className="p-6 rounded-2xl bg-[#111625] border border-[#1E293B] space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-purple-400">
            <GitFork className="w-4 h-4" />
            <span className="font-bold uppercase tracking-wider">Multi-Agent Reactive Thought Tree</span>
          </div>
          <div className="p-4 rounded-xl bg-[#0A0D14] border border-[#1E293B] font-mono text-xs text-slate-300 space-y-2">
            <div className="text-purple-400">root/dispatch → context_evaluator()</div>
            <div className="pl-4 text-cyan-400">├── branch_01: generative_token_graph [READY]</div>
            <div className="pl-4 text-emerald-400">└── branch_02: adaptive_contrast_normalizer [PASS 100%]</div>
          </div>
        </section>
      </div>
    </div>
  );
};
