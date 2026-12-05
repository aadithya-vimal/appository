"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Moon, Wind, BellOff, VolumeX, EyeOff, ShieldCheck, Thermometer, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ZeroInterferenceAmbientCalmComputingWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [calmLevel, setCalmLevel] = useState<'deep' | 'subtle' | 'standby'>('deep');
  const [temperature, setTemperature] = useState(21.5);

  return (
    <div className={`relative min-h-screen bg-[#111315] text-[#D1D5DB] font-sans selection:bg-[#4B5563] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="ambient-computing" isStandalone={isStandalone} />
      <div id="hero">
      {/* Calm Header */}
      <header className="border-b border-[#1F2428] px-8 py-6 flex flex-wrap gap-2 justify-between items-center bg-[#15181B]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#282D32] flex items-center justify-center text-slate-300">
            <BellOff className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-wide text-slate-200">AMBIENT CALM COMPUTING</h1>
            <p className="text-xs text-slate-500 font-normal">Zero-Notification &bull; Subconscious Environmental Feedback</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono bg-[#1E2226] p-1 rounded-full border border-[#2A3036]">
          <button
            onClick={() => setCalmLevel('deep')}
            className={`px-3 py-1 rounded-full transition-all ${calmLevel === 'deep' ? 'bg-[#374151] text-white font-medium' : 'text-slate-400'}`}
          >
            Deep Focus
          </button>
          <button
            onClick={() => setCalmLevel('subtle')}
            className={`px-3 py-1 rounded-full transition-all ${calmLevel === 'subtle' ? 'bg-[#374151] text-white font-medium' : 'text-slate-400'}`}
          >
            Subtle Peripheral
          </button>
        </div>
      </header>

      {/* Main Experience */}
      <main className="max-w-5xl mx-auto px-8 py-16 space-y-12">
        <section className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">Mark Weiser &bull; Calm Technology Manifesto</span>
          <h2 className="text-3xl md:text-4xl font-light text-slate-100 tracking-tight leading-snug">
            Technology that enriches without demanding attention.
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed font-light">
            Moving smoothly between the center and periphery of your awareness. No popup alerts, no vibration buzzers, no cognitive load.
          </p>
        </section>

        {/* Ambient Environmental Signals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#181C20] border border-[#262B30] rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-medium">Bioluminescent Light Wave</span>
              <Sun className="w-4 h-4 text-amber-300/70" />
            </div>
            <div className="h-1.5 bg-gradient-to-r from-amber-500/20 via-amber-300/40 to-amber-500/20 rounded-full animate-pulse" />
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Subtle wall wash luminescence shifts from 5000K daylight to 2200K sunset to synchronize circadian hormones.
            </p>
          </div>

          <div className="bg-[#181C20] border border-[#262B30] rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-medium">Hygrothermal Balance</span>
              <Thermometer className="w-4 h-4 text-emerald-400/70" />
            </div>
            <div className="text-2xl font-light text-slate-200">{temperature}°C &bull; 45% RH</div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Quiet radiant ceiling cooling maintains optimal mental clarity without mechanical fan turbulence.
            </p>
          </div>

          <div className="bg-[#181C20] border border-[#262B30] rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center text-slate-400">
              <span className="text-xs font-medium">Acoustic Masking</span>
              <Wind className="w-4 h-4 text-cyan-400/70" />
            </div>
            <div className="text-xs font-mono text-cyan-300">Pink Noise Spectrum 38 dBA</div>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Generative stochastic rainfall textures dissolve street traffic into deep peripheral calm.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="ambient-computing" footerNote={"© 2026 Xerox PARC · Calm Computing Architectural Foundation"} />
    </div>
  );
};

export default ZeroInterferenceAmbientCalmComputingWebsite;
