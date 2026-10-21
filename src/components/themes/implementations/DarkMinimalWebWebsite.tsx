"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Command, Sparkles, CheckCircle2, Circle, ArrowRight } from "lucide-react";

export const DarkMinimalWebWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#09090B] text-[#FAFAFA] font-sans selection:bg-[#27272A] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3 py-1 rounded-full bg-[#27272A] text-white text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-white hover:text-black transition-all shadow-sm"
        >
          ← APPOSITORY // LINEAR-MINIMAL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#27272A] rounded-2xl bg-[#121215] p-8 sm:p-14 space-y-6">
          <div className="flex justify-between items-center text-xs font-mono text-[#A1A1AA] border-b border-[#27272A] pb-3">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              WORKSPACE // LINEAR SPEED SYSTEM
            </span>
            <span className="bg-[#27272A] px-2 py-0.5 rounded text-[11px] text-white">⌘K COMMAND</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-semibold tracking-tight text-white leading-none">
            Built for focus &amp;<br /><span className="text-[#A1A1AA]">keyboard velocity.</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-lg leading-relaxed font-light">
            Zero bloat, sub-50 millisecond response times, instant offline synchronicity, intuitive command palettes, and the elegance of true dark workspace minimalism.
          </p>
        </header>

        {/* Issue Stream Triage */}
        <div className="border border-[#27272A] rounded-2xl bg-[#121215] p-6 space-y-3">
          <div className="flex justify-between items-center text-xs font-mono text-[#71717A] border-b border-[#27272A] pb-2">
            <span>ACTIVE TRIAGE QUEUE</span>
            <span>CYCLE 42 · 84% COMPLETED</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {[
              { id: "LIN-104", title: "Refactor global keyboard shortcut listener dispatch", status: "In Progress", prio: "Urgent" },
              { id: "LIN-105", title: "Add optimistic UI cache rollback on network timeout", status: "Done", prio: "High" },
              { id: "LIN-106", title: "Support bi-directional graph linking in markdown docs", status: "Todo", prio: "Medium" },
            ].map((issue) => (
              <div key={issue.id} className="flex flex-wrap justify-between items-center p-3 rounded-lg bg-[#18181B] border border-[#27272A] hover:border-zinc-500 transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-purple-400 font-bold">{issue.id}</span>
                  <span className="text-zinc-200 font-sans text-xs">{issue.title}</span>
                </div>
                <div className="flex items-center gap-2 pt-1 sm:pt-0">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">{issue.prio}</span>
                  <span className="text-[10px] text-emerald-400">{issue.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-[#27272A] pt-6 flex flex-wrap justify-between text-xs text-[#71717A] font-mono">
          <span>POWERED BY LOCAL-FIRST SQLITE CACHE SYNC</span>
          <span>LATENCY: 12MS // PRESS [C] TO CREATE ISSUE</span>
        </footer>
      </div>
    </div>
  );
};
