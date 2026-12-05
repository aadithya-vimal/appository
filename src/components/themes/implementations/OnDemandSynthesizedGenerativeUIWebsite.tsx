"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Wand2, RefreshCw, Layout, Code2, Sliders, Check } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const OnDemandSynthesizedGenerativeUIWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [prompt, setPrompt] = useState('Build a real-time financial portfolio heat-map with currency swap widget');
  const [componentType, setComponentType] = useState<'finance' | 'booking' | 'analytics'>('finance');

  return (
    <div className={`relative min-h-screen bg-[#0D0B14] text-[#E8E6F0] font-sans selection:bg-[#8B5CF6] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="generative-ui" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className="border-b border-[#2D283E] bg-[#13101E] px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] flex items-center justify-center text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">GEN_UI &bull; SYNTHESIZER</h1>
              <p className="text-xs text-purple-300">Just-In-Time Component Generation on Natural Intent</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setComponentType('finance')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${componentType === 'finance' ? 'bg-[#8B5CF6] text-white' : 'bg-[#1E1A2E] text-slate-300'}`}
            >
              Fintech Widget
            </button>
            <button
              onClick={() => setComponentType('booking')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${componentType === 'booking' ? 'bg-[#8B5CF6] text-white' : 'bg-[#1E1A2E] text-slate-300'}`}
            >
              Flight Booking
            </button>
            <button
              onClick={() => setComponentType('analytics')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${componentType === 'analytics' ? 'bg-[#8B5CF6] text-white' : 'bg-[#1E1A2E] text-slate-300'}`}
            >
              SaaS Metrics
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Intent Prompt Box */}
        <div className="bg-[#171326] border border-[#2D283E] rounded-2xl p-6 shadow-xl space-y-4">
          <span className="text-xs uppercase font-mono tracking-wider text-purple-400 font-bold">Natural Language User Intent</span>
          <div className="flex gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="flex-1 bg-[#0D0B14] border border-[#3A3350] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
            />
            <button className="px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white font-bold text-xs rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.4)] flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Synthesize UI
            </button>
          </div>
        </div>

        {/* Real-time Rendered Generative Component */}
        <div className="bg-[#171326] border-2 border-[#8B5CF6]/50 rounded-2xl p-8 shadow-[0_0_30px_rgba(139,92,246,0.15)]">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
              <Check className="w-4 h-4" /> Synthesized in 42ms &bull; React Server Component
            </span>
            <div className="flex gap-2 text-xs text-purple-300 font-mono">
              <span>TypeScript</span> &bull; <span>Tailwind CSS</span>
            </div>
          </div>

          {componentType === 'finance' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0D0B14] p-5 rounded-xl border border-[#2D283E]">
                <span className="text-xs text-slate-400">BTC / USD Portfolio Allocation</span>
                <div className="text-2xl font-bold text-white mt-1">$142,850.00</div>
                <div className="text-xs text-emerald-400 font-bold mt-1">+14.2% Today</div>
              </div>
              <div className="bg-[#0D0B14] p-5 rounded-xl border border-[#2D283E]">
                <span className="text-xs text-slate-400">ETH / Staking Yield</span>
                <div className="text-2xl font-bold text-white mt-1">4.82% APY</div>
                <div className="text-xs text-purple-400 font-bold mt-1">Compounded Hourly</div>
              </div>
              <div className="bg-[#0D0B14] p-5 rounded-xl border border-[#2D283E]">
                <span className="text-xs text-slate-400">Instant Liquidity Swap</span>
                <button className="w-full mt-2 py-2 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-lg text-xs font-bold transition-all">
                  Execute 1-Click Swap
                </button>
              </div>
            </div>
          )}

          {componentType === 'booking' && (
            <div className="bg-[#0D0B14] p-6 rounded-xl border border-[#2D283E] space-y-4">
              <h3 className="text-lg font-bold text-white">Synthesized Flight Search Card</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3 bg-[#13101E] rounded-lg border border-[#2D283E]">SFO &rarr; HND (Tokyo)</div>
                <div className="p-3 bg-[#13101E] rounded-lg border border-[#2D283E]">Oct 14 - Oct 28</div>
                <button className="py-3 bg-pink-600 text-white rounded-lg font-bold text-xs">Search 24 Airlines</button>
              </div>
            </div>
          )}

          {componentType === 'analytics' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#0D0B14] p-5 rounded-xl border border-[#2D283E]">
                <span className="text-xs text-slate-400">Monthly Recurring Revenue</span>
                <div className="text-3xl font-bold text-white">$84,300</div>
              </div>
              <div className="bg-[#0D0B14] p-5 rounded-xl border border-[#2D283E]">
                <span className="text-xs text-slate-400">Churn Rate</span>
                <div className="text-3xl font-bold text-emerald-400">0.8%</div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="generative-ui" footerNote={"© 2026 Generative UI Engine · Zero Pre-baked Templates · 100% Dynamic On-Demand"} />
    </div>
  );
};

export default OnDemandSynthesizedGenerativeUIWebsite;
