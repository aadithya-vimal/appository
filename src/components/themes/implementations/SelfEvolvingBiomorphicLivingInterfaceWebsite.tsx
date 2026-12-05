"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Dna, Activity, RefreshCw, Layers, Compass, Wind } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SelfEvolvingBiomorphicLivingInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [generationCount, setGenerationCount] = useState(148);
  const [entropyLevel, setEntropyLevel] = useState(12);

  return (
    <div className={`relative min-h-screen bg-[#070D0B] text-[#D8E8E2] font-sans selection:bg-[#10B981] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="living-interface" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-emerald-900/40 bg-[#0E1A16] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
            <Dna className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-wider">LIVING_INTERFACE &bull; BIOMORPHIC</h1>
            <p className="text-xs text-emerald-400">Self-Evolving Organic Genetic Mutation Engine</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
          <span>Gen #{generationCount}</span> &bull; <span>Entropy: {entropyLevel}%</span>
        </div>
      </header>

      {/* Main Stage */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-8 text-center">
        <section className="bg-[#0E1A16] border border-emerald-800/40 rounded-3xl p-8 space-y-4 shadow-xl">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
            Cellular Automata UI Metamorphism
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            An Interface That Grows, Breathes, and Adapts
          </h2>
          <p className="text-xs md:text-sm text-emerald-200/70 max-w-xl mx-auto leading-relaxed">
            Buttons evolve ergonomic curvature based on click heat-maps. Color palettes shift like autumn leaves in rhythm with your circadian alertness.
          </p>

          <div className="pt-4">
            <button
              onClick={() => { setGenerationCount(g => g + 1); setEntropyLevel(e => (e + 4) % 100); }}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_0_15px_#10B981] transition-all"
            >
              🌱 Trigger Genetic Mutation
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="living-interface" footerNote={"© 2026 Biomorphic Digital Organisms · Genetic Algorithm Canvas Specification"} />
    </div>
  );
};

export default SelfEvolvingBiomorphicLivingInterfaceWebsite;
