'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Cpu, Sliders, Volume2, Power, RotateCw, Lightbulb } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface Gizmo {
  id: string;
  name: string;
  category: string;
  desc: string;
  emoji: string;
  powerOn: boolean;
  colorAccent: string;
}

const GIZMOS: Gizmo[] = [
  {
    id: 'g1',
    name: 'Boba-Bubble Ultrasonic Diffuser',
    category: 'Sensory Desk Gadgets',
    desc: 'Breathes scented steam rings synchronized with lo-fi beats.',
    emoji: '🫧🧋',
    powerOn: true,
    colorAccent: 'border-pink-500 bg-pink-50 text-pink-900',
  },
  {
    id: 'g2',
    name: 'Kinetic Cat Ear Wave Antenna',
    category: 'Wearable Tech',
    desc: 'Twitches and swivels depending on concentration and heart rate.',
    emoji: '🐱📡',
    powerOn: false,
    colorAccent: 'border-amber-500 bg-amber-50 text-amber-900',
  },
  {
    id: 'g3',
    name: 'Pocket Synth Kazoo V2',
    category: 'Audio Inventions',
    desc: 'Turns humming into 8-bit chiptune square waves and arpeggios.',
    emoji: '🎷👾',
    powerOn: true,
    colorAccent: 'border-emerald-500 bg-emerald-50 text-emerald-900',
  },
];

export const PlayfulGadgetInventionLabWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [gizmoList, setGizmoList] = useState<Gizmo[]>(GIZMOS);
  const [labEnergy, setLabEnergy] = useState(88);

  const togglePower = (id: string) => {
    setGizmoList(prev =>
      prev.map(g => (g.id === id ? { ...g, powerOn: !g.powerOn } : g))
    );
  };

  return (
    <div className="relative min-h-screen bg-violet-50 text-slate-900 font-sans selection:bg-violet-300 overflow-x-clip">
      <ThemeNavbar slug="fun-tech" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/90 backdrop-blur-md border-b-4 border-violet-300 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-violet-200 hover:bg-violet-300 text-violet-950 font-black text-xs border-2 border-violet-400 transition-all shadow-[0_3px_0_#7c3aed]"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl animate-spin" style={{ animationDuration: '8s' }}>🧪</span>
              <div>
                <h1 className="text-xl font-black text-violet-700 tracking-tight flex items-center gap-2">
                  GIZMOLAB 9000
                </h1>
                <p className="text-xs font-bold text-violet-500">Quirky Consumer Electronics & Playful Invention Prototyping</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-violet-200 px-3.5 py-1.5 rounded-2xl border-2 border-violet-400 text-xs font-black text-violet-950 shadow-[0_3px_0_#7c3aed]">
            <Cpu size={16} className="text-violet-700" />
            <span>Lab Voltage: {labEnergy}V</span>
          </div>
        </div>
      </header>

      {/* Main Gizmo Showcase */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Hero Interactive Invention Banner */}
        <section className="bg-gradient-to-r from-violet-300 via-pink-200 to-amber-200 rounded-3xl p-8 md:p-12 border-4 border-slate-900 shadow-[8px_8px_0_#0f172a] text-slate-900 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-black border-2 border-slate-900 shadow-[2px_2px_0_#0f172a]">
            <Lightbulb size={14} className="text-amber-500" /> Weird & Wonderful Hardware Hackathon
          </span>
          <h2 className="text-3xl md:text-5xl font-black leading-tight">
            Technology made for giggles, sparks & tactile joy.
          </h2>
          <p className="text-sm md:text-base font-bold text-slate-800 max-w-xl">
            Who said electronics have to be boring grey slabs? We build neon dials, clacking mechanical levers, and whimsical robots.
          </p>
        </section>

        {/* Gizmos List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Sparkles size={20} className="text-violet-600" /> Active Prototype Bench
            </h3>
            <span className="text-xs text-slate-500 font-bold">Flip power switches to test micro-circuits</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {gizmoList.map(g => (
              <div
                key={g.id}
                className={`rounded-3xl p-6 border-4 border-slate-900 shadow-[6px_6px_0_#0f172a] bg-white flex flex-col justify-between space-y-4`}
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black uppercase tracking-wider bg-violet-100 text-violet-900 px-2.5 py-1 rounded-xl border border-violet-300">
                      {g.category}
                    </span>
                    <span
                      className={`text-xs font-black px-2 py-0.5 rounded-full ${
                        g.powerOn ? 'bg-emerald-400 text-emerald-950' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {g.powerOn ? '⚡ ACTIVE' : 'OFFLINE'}
                    </span>
                  </div>
                  <div className={`text-6xl text-center py-6 select-none transition-transform ${g.powerOn ? 'scale-110' : 'opacity-60'}`}>
                    {g.emoji}
                  </div>
                  <h4 className="text-lg font-black text-slate-900">{g.name}</h4>
                  <p className="text-xs font-medium text-slate-600 mt-1">{g.desc}</p>
                </div>

                <div className="pt-4 border-t-2 border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-400">STATUS: {g.powerOn ? 'ONLINE' : 'STANDBY'}</span>
                  <button
                    onClick={() => togglePower(g.id)}
                    className={`px-4 py-2 rounded-2xl font-black text-xs border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] active:translate-y-0.5 transition-all flex items-center gap-1.5 ${
                      g.powerOn ? 'bg-rose-400 hover:bg-rose-300 text-slate-950' : 'bg-emerald-400 hover:bg-emerald-300 text-slate-950'
                    }`}
                  >
                    <Power size={14} /> {g.powerOn ? 'Turn Off' : 'Power Up'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="fun-tech" footerNote={"GizmoLab 9000 • Hardware for Human Smiles • Theme: Fun Tech"} />
    </div>
  );
};
