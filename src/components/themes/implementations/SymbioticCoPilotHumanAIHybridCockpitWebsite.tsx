"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { User, Bot, Sparkles, Sliders, Shield, Zap, ArrowRightLeft, Activity } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SymbioticCoPilotHumanAIHybridCockpitWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [autonomyLevel, setAutonomyLevel] = useState(50);

  return (
    <div className={`relative min-h-screen bg-[#0C0F17] text-[#E5E9F0] font-sans selection:bg-[#4F46E5] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="human-ai-hybrid" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-[#1F2937] bg-[#111827] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <ArrowRightLeft className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-wider">SYMBIOTIC COCKPIT &bull; HYBRID</h1>
            <p className="text-xs text-indigo-400">Human-In-The-Loop Augmented Decision Matrix</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-[#1F2937] px-4 py-1.5 rounded-full border border-gray-700 text-xs">
          <span className="text-slate-400">Autonomy Balance:</span>
          <input
            type="range"
            min="0"
            max="100"
            value={autonomyLevel}
            onChange={(e) => setAutonomyLevel(Number(e.target.value))}
            className="w-24 accent-indigo-500"
          />
          <span className="font-mono font-bold text-indigo-400">{autonomyLevel}% AI</span>
        </div>
      </header>

      {/* Main Cockpit Experience */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Human Agency Side */}
          <div className="bg-[#111827] border border-blue-900/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-blue-400 font-bold uppercase text-xs">
              <User className="w-4 h-4" /> Human Intent &amp; Governance
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Strategic oversight, ethical judgment, contextual ambiguity resolution, and final sign-off authority on high-stakes outcomes.
            </p>
            <div className="p-3 bg-[#1F2937] rounded-xl text-xs space-y-1">
              <span className="text-slate-400">Active Directive:</span>
              <p className="font-semibold text-white">Scale green hydrogen production while strictly enforcing zero-emission water discharge.</p>
            </div>
          </div>

          {/* AI Computational Synthesis Side */}
          <div className="bg-[#111827] border border-indigo-900/40 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-indigo-400 font-bold uppercase text-xs">
              <Bot className="w-4 h-4" /> AI Generative Copilot
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Real-time multi-dimensional parameter search, thermodynamic simulation, and failure mode prediction across 10,000 parallel scenario runs.
            </p>
            <div className="p-3 bg-[#1F2937] rounded-xl text-xs space-y-1">
              <span className="text-slate-400">Optimal Recommendation:</span>
              <p className="font-semibold text-indigo-300">Option #3 maximizes power efficiency by 18.2% with zero safety margins breached.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="human-ai-hybrid" footerNote={"© 2026 Human-AI Symbiosis Foundation · Co-Pilot Control Architecture"} />
    </div>
  );
};

export default SymbioticCoPilotHumanAIHybridCockpitWebsite;
