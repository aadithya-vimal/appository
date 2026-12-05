"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { EyeOff, Radio, Activity, Zap, Cpu, Compass, Shield } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HapticNeuralDirectPostScreenInterfaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [neuralBandwidth, setNeuralBandwidth] = useState(1.4);
  const [synapticFeedback, setSynapticFeedback] = useState<'tactile' | 'proprioceptive' | 'thermal'>('tactile');

  return (
    <div className={`relative min-h-screen bg-[#050508] text-[#D1D5DB] font-mono selection:bg-[#EC4899] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="post-screen" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-pink-900/30 bg-[#0B0B12] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-pink-600/20 border border-pink-500 flex items-center justify-center text-pink-400">
            <EyeOff className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-wider">POST-SCREEN &bull; NEURAL INTERFACE</h1>
            <p className="text-[10px] text-pink-400">Direct Non-Invasive Synaptic &amp; Haptic Field</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-pink-400">
          <Activity className="w-4 h-4 animate-pulse" /> BCI Link Stable: {neuralBandwidth} Gb/s
        </div>
      </header>

      {/* Main Experience */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-pink-500 font-bold">Zero Photons Required</span>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Direct Sensory Consciousness Streaming
          </h2>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-sans">
            Bypassing optical corneas and OLED glass entirely. Information, geometry, and spatial orientation are synthesized directly as haptic texture impulses and tactile proprioception.
          </p>
        </div>

        {/* Sensory Channel Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#0E0E17] border border-pink-900/40 rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-white uppercase">Ultrasonic Surface Acoustic Waves</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Sub-millimeter acoustic pressure nodes create palpable virtual keys floating in mid-air.
            </p>
          </div>

          <div className="bg-[#0E0E17] border border-pink-900/40 rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-white uppercase">Thermal Micro-Peltier Matrix</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Instantaneous temperature gradients convey urgency, direction, and contextual weight.
            </p>
          </div>

          <div className="bg-[#0E0E17] border border-pink-900/40 rounded-2xl p-6 space-y-2">
            <h3 className="text-sm font-bold text-white uppercase">Electrotactile Friction Mapping</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Variable skin-friction modulation lets users feel smooth silk vs coarse stone digital textures.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="post-screen" footerNote={"© 2026 Direct Neural BCI Consortium · Zero-Screen Interaction Protocol"} />
    </div>
  );
};

export default HapticNeuralDirectPostScreenInterfaceWebsite;
