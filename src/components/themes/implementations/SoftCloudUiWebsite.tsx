'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Cloud, Feather, Moon, Volume2, Shield, Heart, Bell } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SoftCloudUiWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [calmLevel, setCalmLevel] = useState(85);
  const [ambientSound, setAmbientSound] = useState(true);
  const [activePreset, setActivePreset] = useState<'cloud' | 'lavender' | 'mint'>('cloud');

  const presets = {
    cloud: 'from-slate-100 via-sky-50 to-indigo-50/50',
    lavender: 'from-purple-50 via-pink-50 to-indigo-50',
    mint: 'from-emerald-50 via-teal-50 to-cyan-50',
  };

  return (
    <div className={`relative min-h-screen bg-gradient-to-br ${presets[activePreset]} text-slate-700 font-sans transition-all duration-700 overflow-x-clip`}>
      <ThemeNavbar slug="soft" isStandalone={isStandalone} />
      <div id="hero">
      {/* Soft Header */}
      <header className=" backdrop-blur-lg bg-white/40 border-b border-white/60 px-6 py-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/70 hover:bg-white text-slate-600 font-semibold text-xs shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_2px_8px_rgba(0,0,0,0.04)] transition-all"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/80 flex items-center justify-center text-sky-400 shadow-[inset_0_1px_2px_rgba(255,255,255,1),0_4px_12px_rgba(0,0,0,0.03)]">
                <Cloud size={20} />
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-800 tracking-tight">Velvet & Cloud UI</h1>
                <p className="text-xs text-slate-400">Pillowy Neumorphic Surfaces & Gentle Feedback</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAmbientSound(!ambientSound)}
              className={`p-2.5 rounded-2xl transition-all ${
                ambientSound
                  ? 'bg-sky-100/70 text-sky-700 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_2px_6px_rgba(0,0,0,0.03)]'
                  : 'bg-white/60 text-slate-400'
              }`}
            >
              <Volume2 size={16} />
            </button>
            <button className="p-2.5 rounded-2xl bg-white/70 text-slate-600 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_2px_6px_rgba(0,0,0,0.03)]">
              <Bell size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Soft Space */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        {/* Soft Hero Bubble */}
        <section className="bg-white/60 backdrop-blur-xl rounded-[32px] p-8 md:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.03),inset_0_2px_4px_rgba(255,255,255,0.9)] border border-white/80 space-y-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 bg-sky-50/80 px-3.5 py-1.5 rounded-full w-fit border border-sky-100">
            <Feather size={14} /> Low Friction Tactile Design
          </div>
          <h2 className="text-3xl md:text-5xl font-normal text-slate-800 tracking-tight leading-tight">
            Softened edges, ambient light, zero harshness.
          </h2>
          <p className="text-sm md:text-base text-slate-500 max-w-2xl font-normal leading-relaxed">
            Designed to reduce cognitive load and visual tension through marshmallow ergonomics, organic gradient curves, and whispering interactions.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <div className="flex gap-2">
              {(['cloud', 'lavender', 'mint'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setActivePreset(p)}
                  className={`px-4 py-2 rounded-2xl text-xs font-semibold capitalize transition-all ${
                    activePreset === p
                      ? 'bg-slate-800 text-white shadow-md'
                      : 'bg-white/80 text-slate-600 hover:bg-white shadow-xs'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Soft Controls & Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/50 backdrop-blur-md rounded-3xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.02),inset_0_1px_2px_rgba(255,255,255,0.8)] border border-white/60 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-400 flex items-center justify-center shadow-xs">
              <Moon size={18} />
            </div>
            <h3 className="text-base font-semibold text-slate-800">Calmness Index</h3>
            <p className="text-xs text-slate-500">Fine-tune micro-animations and surface soft blurs.</p>
            <div className="space-y-2 pt-2">
              <input
                type="range"
                min="0"
                max="100"
                value={calmLevel}
                onChange={e => setCalmLevel(Number(e.target.value))}
                className="w-full accent-sky-400 bg-slate-200 rounded-lg h-2"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Gentle</span>
                <span>{calmLevel}%</span>
                <span>Velvet</span>
              </div>
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-md rounded-3xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.02),inset_0_1px_2px_rgba(255,255,255,0.8)] border border-white/60 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-400 flex items-center justify-center shadow-xs">
              <Heart size={18} />
            </div>
            <h3 className="text-base font-semibold text-slate-800">Sensory Rest</h3>
            <p className="text-xs text-slate-500">Zero high-contrast black borders or sharp rectangular corners.</p>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50/80 px-3 py-1.5 rounded-2xl w-fit">
              <Shield size={14} /> Retina Comfort Verified
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-md rounded-3xl p-6 shadow-[0_10px_25px_rgba(0,0,0,0.02),inset_0_1px_2px_rgba(255,255,255,0.8)] border border-white/60 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-400 flex items-center justify-center shadow-xs">
              <Feather size={18} />
            </div>
            <h3 className="text-base font-semibold text-slate-800">Marshmallow Shadows</h3>
            <p className="text-xs text-slate-500">Multi-layered diffused drop shadows mimicking morning mist.</p>
            <p className="text-xs font-mono text-slate-400 bg-white/80 p-2 rounded-xl border border-white">
              blur: 32px | spread: -4px
            </p>
          </div>
        </div>
      </main>

      {/* Soft Footer */}
      </div>
      <ThemeEcosystemSuite slug="soft" footerNote={"Quietly crafted for serene digital moments • Theme: Soft"} />
    </div>
  );
};
