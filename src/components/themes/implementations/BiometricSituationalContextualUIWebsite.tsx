"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Heart, Activity, Sun, Shield, Compass, Sparkles, Sliders, Thermometer } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const BiometricSituationalContextualUIWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [heartRate, setHeartRate] = useState(72);
  const [contextEnvironment, setContextEnvironment] = useState<'focused-work' | 'intense-workout' | 'evening-rest'>('focused-work');

  return (
    <div className={`relative min-h-screen bg-[#090D16] text-[#E2E8F0] font-sans selection:bg-[#10B981] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="contextual-ui" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-emerald-900/30 bg-[#0F172A]/80 backdrop-blur-xl px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
            <Heart className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-wider">CONTEXTUAL_UI &bull; BIOMETRIC</h1>
            <p className="text-xs text-emerald-400">Situational Awareness &bull; Autonomic Modulation</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-[#1E293B] px-3.5 py-1.5 rounded-full border border-slate-700 text-xs">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span className="text-slate-300">Heart Rate:</span>
          <span className="font-mono font-bold text-emerald-400">{heartRate} BPM</span>
        </div>
      </header>

      {/* Main Experience */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        <div className="flex justify-center gap-3">
          {[
            { id: 'focused-work', label: '💼 Deep Work Session', hr: 68 },
            { id: 'intense-workout', label: '🏃 Anaerobic Training', hr: 142 },
            { id: 'evening-rest', label: '🌙 Circadian Recovery', hr: 58 }
          ].map(env => (
            <button
              key={env.id}
              onClick={() => { setContextEnvironment(env.id as any); setHeartRate(env.hr); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${contextEnvironment === env.id ? 'bg-emerald-500 text-black border-white shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 'bg-[#1E293B] text-slate-300 border-slate-700'}`}
            >
              {env.label}
            </button>
          ))}
        </div>

        {/* Dynamic Context Canvas */}
        <section className="bg-[#111827] border border-emerald-900/40 rounded-3xl p-8 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">Context State: {contextEnvironment.toUpperCase()}</span>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            {contextEnvironment === 'focused-work' && 'High-Density Typography & Zero-Distraction Palette'}
            {contextEnvironment === 'intense-workout' && 'High-Contrast Large Glanceable Metric HUD'}
            {contextEnvironment === 'evening-rest' && 'Warm Amber Dark-Shift & Low Cognitive Density'}
          </h2>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
            Layout proportions, contrast ratios, and interactive density automatically shift to match physiological arousal and environmental illuminance.
          </p>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="contextual-ui" footerNote={"© 2026 Contextual Computing Laboratories · Autonomic Interface Standard"} />
    </div>
  );
};

export default BiometricSituationalContextualUIWebsite;
