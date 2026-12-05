"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Layout, Smartphone, Monitor, Tablet, Sparkles, Sliders, Box } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MorphingPolymorphicAdaptiveUIWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [deviceTarget, setDeviceTarget] = useState<'watch' | 'foldable' | 'ultrawide'>('foldable');

  return (
    <div className={`relative min-h-screen bg-[#0E0B16] text-[#E0DDF0] font-sans selection:bg-[#9D4EDD] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="adaptive-ui" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-purple-900/40 bg-[#161224] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-wider">ADAPTIVE_UI &bull; POLYMORPHIC</h1>
            <p className="text-xs text-purple-400">Fluid Topology Morphing &bull; Continuous Aspect Ratio Resiliency</p>
          </div>
        </div>

        <div className="flex gap-2">
          {['watch', 'foldable', 'ultrawide'].map(mode => (
            <button
              key={mode}
              onClick={() => setDeviceTarget(mode as any)}
              className={`px-3 py-1 rounded-lg text-xs uppercase font-bold border transition-all ${deviceTarget === mode ? 'bg-purple-600 text-white border-white' : 'bg-[#221B38] text-slate-300 border-purple-950'}`}
            >
              {mode}
            </button>
          ))}
        </div>
      </header>

      {/* Main Stage */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-8 text-center">
        <section className="bg-[#161224] border border-purple-900/50 rounded-3xl p-8 space-y-4 shadow-xl">
          <span className="text-xs font-mono uppercase tracking-widest text-purple-400 font-bold">
            Active Morph State: {deviceTarget.toUpperCase()}
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Polymorphic Layout Metamorphosis
          </h2>
          <p className="text-xs md:text-sm text-purple-200/80 max-w-xl mx-auto leading-relaxed">
            Components dynamically dissolve, re-flow, split into dual-screen hinges, or expand into 32:9 spatial canvases without losing user state.
          </p>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="adaptive-ui" footerNote={"© 2026 Adaptive Polymorphic UI Architecture · Dynamic Container Queries Level 3"} />
    </div>
  );
};

export default MorphingPolymorphicAdaptiveUIWebsite;
