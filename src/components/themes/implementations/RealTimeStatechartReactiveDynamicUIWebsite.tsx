"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Zap, Play, RefreshCw, Layers, ShieldCheck, Sliders, ArrowRight } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const RealTimeStatechartReactiveDynamicUIWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [fsmState, setFsmState] = useState<'idle' | 'authenticating' | 'streaming' | 'complete'>('streaming');

  return (
    <div className={`relative min-h-screen bg-[#0A0D14] text-[#E2E8F0] font-mono selection:bg-[#38BDF8] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="dynamic-ui" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-[#1E293B] bg-[#0F172A] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#38BDF8] flex items-center justify-center text-black font-black">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-wider">DYNAMIC_UI &bull; STATECHART REACTIVE</h1>
            <p className="text-[10px] text-[#38BDF8]">Deterministic Finite State Machine Transitions</p>
          </div>
        </div>

        <div className="flex gap-2">
          {['idle', 'authenticating', 'streaming', 'complete'].map(st => (
            <button
              key={st}
              onClick={() => setFsmState(st as any)}
              className={`px-3 py-1 rounded text-xs uppercase font-bold border transition-all ${fsmState === st ? 'bg-[#38BDF8] text-black border-white' : 'bg-[#1E293B] text-slate-300 border-slate-700'}`}
            >
              {st}
            </button>
          ))}
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-8">
        <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex justify-between items-center border-b border-[#1E293B] pb-3">
            <span className="text-xs text-[#38BDF8] font-bold uppercase">XState Machine State Node</span>
            <span className="text-xs text-emerald-400 font-mono">STATUS: {fsmState.toUpperCase()}</span>
          </div>
          <div className="bg-[#05070B] p-4 rounded-xl text-xs space-y-2 text-slate-300">
            <div>&gt; CURRENT_STATE: statechart.{fsmState}</div>
            <div>&gt; GUARD_CONDITIONS: (tokenValid === true &amp;&amp; latency &lt; 50ms)</div>
            <div>&gt; ON_EVENT [NEXT_TRANSITION] &rarr; statechart.evaluating</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="dynamic-ui" footerNote={"© 2026 Reactive Statechart Engine · Formally Verified Transitions"} />
    </div>
  );
};

export default RealTimeStatechartReactiveDynamicUIWebsite;
