import React, { useState } from 'react';
import { Activity, Zap, Play, RefreshCw, Layers, ShieldCheck, Sliders, ArrowRight } from 'lucide-react';

export const RealTimeStatechartReactiveDynamicUIWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const [fsmState, setFsmState] = useState<'idle' | 'authenticating' | 'streaming' | 'complete'>('streaming');

  return (
    <div className={`min-h-screen bg-[#0A0D14] text-[#E2E8F0] font-mono selection:bg-[#38BDF8] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-hidden'}`}>
      {/* Header */}
      <header className="border-b border-[#1E293B] bg-[#0F172A] px-6 py-4 flex justify-between items-center">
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
      <footer className="border-t border-[#1E293B] bg-[#0F172A] py-4 text-center text-xs text-slate-500 font-mono">
        &copy; 2026 Reactive Statechart Engine &bull; Formally Verified Transitions
      </footer>
    </div>
  );
};

export default RealTimeStatechartReactiveDynamicUIWebsite;
