'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Smile, Shapes, RotateCw, Heart, Music, Shuffle, Award } from 'lucide-react';

interface ToyBlock {
  id: string;
  shape: 'cube' | 'cylinder' | 'pyramid' | 'arch' | 'star';
  color: string;
  pattern: string;
  label: string;
  height: number;
}

const INITIAL_BLOCKS: ToyBlock[] = [
  { id: 'b1', shape: 'cube', color: 'bg-rose-500 text-white border-rose-600', pattern: 'dots', label: 'Play', height: 80 },
  { id: 'b2', shape: 'cylinder', color: 'bg-amber-400 text-amber-950 border-amber-500', pattern: 'stripes', label: 'Build', height: 96 },
  { id: 'b3', shape: 'arch', color: 'bg-emerald-500 text-white border-emerald-600', pattern: 'solid', label: 'Create', height: 72 },
  { id: 'b4', shape: 'pyramid', color: 'bg-sky-500 text-white border-sky-600', pattern: 'grid', label: 'Imagine', height: 88 },
  { id: 'b5', shape: 'star', color: 'bg-purple-500 text-white border-purple-600', pattern: 'solid', label: 'Wonder', height: 76 },
];

export const PlayfulToyBlocksWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const [blocks, setBlocks] = useState<ToyBlock[]>(INITIAL_BLOCKS);
  const [activeMood, setActiveMood] = useState<'bouncy' | 'wiggly' | 'mega'>('bouncy');
  const [points, setPoints] = useState(140);
  const [soundOn, setSoundOn] = useState(true);

  const shuffleBlocks = () => {
    setBlocks(prev => [...prev].sort(() => Math.random() - 0.5));
    setPoints(p => p + 25);
  };

  const addBlock = () => {
    const shapes: ('cube' | 'cylinder' | 'pyramid' | 'arch' | 'star')[] = ['cube', 'cylinder', 'pyramid', 'arch', 'star'];
    const colors = [
      'bg-pink-500 text-white border-pink-600',
      'bg-indigo-500 text-white border-indigo-600',
      'bg-teal-400 text-teal-950 border-teal-500',
      'bg-orange-400 text-orange-950 border-orange-500',
    ];
    const labels = ['Joy', 'Fun', 'Bounce', 'Pop', 'Zoom', 'Giggle'];
    
    const newB: ToyBlock = {
      id: 'b-' + Date.now(),
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      pattern: 'solid',
      label: labels[Math.floor(Math.random() * labels.length)],
      height: 70 + Math.floor(Math.random() * 30),
    };
    setBlocks(prev => [...prev, newB]);
    setPoints(p => p + 50);
  };

  return (
    <div className="min-h-screen bg-amber-50 text-slate-900 font-sans selection:bg-rose-300 selection:text-rose-900">
      {/* Header Bar */}
      <header className="sticky top-0 z-50 bg-amber-100/90 backdrop-blur-md border-b-4 border-amber-300 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/themes"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-200 hover:bg-amber-300 text-amber-900 font-bold border-2 border-amber-400 text-sm shadow-[0_4px_0_#d97706] active:translate-y-1 active:shadow-none transition-all"
            >
              <ArrowLeft size={16} /> Back
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-3xl">🧩</span>
              <div>
                <h1 className="text-2xl font-black text-rose-600 tracking-tight flex items-center gap-2">
                  BLOCKIVERSE <span className="text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full font-extrabold uppercase">Toy Lab</span>
                </h1>
                <p className="text-xs font-semibold text-amber-800">Tactile Wooden Blocks & Creative Physics Engine</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSoundOn(!soundOn)}
              className={`p-2 rounded-2xl border-2 font-bold transition-all shadow-[0_4px_0_#94a3b8] active:translate-y-1 active:shadow-none ${
                soundOn ? 'bg-emerald-400 text-emerald-950 border-emerald-500' : 'bg-slate-200 text-slate-500 border-slate-300'
              }`}
            >
              <Music size={18} />
            </button>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-yellow-300 border-2 border-yellow-500 font-black text-yellow-950 shadow-[0_4px_0_#ca8a04]">
              <Award size={18} className="text-yellow-700" />
              <span>{points} pts</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Interactive Toy Studio */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {/* Banner Hero */}
        <section className="bg-gradient-to-r from-rose-400 via-amber-300 to-sky-400 rounded-3xl p-8 border-4 border-slate-900 shadow-[8px_8px_0_#0f172a] text-slate-900">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 bg-white/90 px-3.5 py-1 rounded-full text-xs font-extrabold text-slate-800 uppercase tracking-wide border-2 border-slate-900 shadow-[2px_2px_0_#0f172a]">
                <Sparkles size={14} className="text-amber-500" /> Modular Geometric Sandbox
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-950 leading-tight">
                Stack, tumble & explore joyful physics!
              </h2>
              <p className="text-sm md:text-base font-bold text-slate-800 max-w-xl">
                Every element has weight, spring, and vibrant primary paint. Drag and arrange blocks to build whimsical structures.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={addBlock}
                className="px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-black text-base border-3 border-slate-900 shadow-[4px_4px_0_#0f172a] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
              >
                <Shapes size={20} /> Drop New Block
              </button>
              <button
                onClick={shuffleBlocks}
                className="px-5 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-black text-base border-3 border-slate-900 shadow-[4px_4px_0_#0f172a] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
              >
                <Shuffle size={20} /> Shuffle Stack
              </button>
            </div>
          </div>
        </section>

        {/* The Sandbox Stage */}
        <section className="bg-white rounded-3xl border-4 border-slate-900 p-8 shadow-[8px_8px_0_#0f172a] relative overflow-hidden">
          <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-slate-100">
            <div>
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                <span>🎪</span> Active Tower Playground
              </h3>
              <p className="text-xs text-slate-500 font-bold">Total Stack Elements: {blocks.length}</p>
            </div>
            <div className="flex gap-2">
              {(['bouncy', 'wiggly', 'mega'] as const).map(mood => (
                <button
                  key={mood}
                  onClick={() => setActiveMood(mood)}
                  className={`px-3 py-1.5 rounded-xl font-black text-xs border-2 border-slate-900 uppercase transition-all ${
                    activeMood === mood
                      ? 'bg-rose-500 text-white shadow-[2px_2px_0_#0f172a]'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          {/* Block Visualizer Area */}
          <div className="min-h-[280px] bg-amber-50/50 rounded-2xl border-2 border-dashed border-amber-300 p-6 flex flex-wrap items-end justify-center gap-4">
            {blocks.map((block, idx) => {
              const animClass =
                activeMood === 'bouncy'
                  ? 'hover:-translate-y-4 hover:rotate-3'
                  : activeMood === 'wiggly'
                  ? 'hover:rotate-6 hover:scale-105'
                  : 'hover:scale-125';

              return (
                <div
                  key={block.id}
                  style={{ minHeight: `${block.height}px`, minWidth: '90px' }}
                  className={`flex flex-col items-center justify-center p-3 rounded-2xl border-4 cursor-pointer select-none transition-transform duration-200 ${block.color} ${animClass} shadow-[4px_4px_0_#0f172a] relative group`}
                  onClick={() => setPoints(p => p + 10)}
                >
                  <span className="text-xs font-black tracking-wider uppercase mb-1">{block.label}</span>
                  <div className="w-4 h-4 rounded-full bg-white/40 group-hover:animate-ping" />
                  <span className="text-[10px] font-mono mt-1 opacity-75">#{idx + 1}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-slate-500 font-bold">
            <span className="flex items-center gap-1.5">
              <Smile size={16} className="text-rose-500" /> Click any block to bounce and earn building points!
            </span>
            <button
              onClick={() => {
                setBlocks(INITIAL_BLOCKS);
                setPoints(140);
              }}
              className="text-slate-400 hover:text-slate-700 flex items-center gap-1 underline underline-offset-2"
            >
              <RotateCw size={12} /> Reset to starter set
            </button>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-yellow-100 rounded-3xl p-6 border-3 border-slate-900 shadow-[6px_6px_0_#0f172a] space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 border-2 border-slate-900 flex items-center justify-center text-2xl shadow-[2px_2px_0_#0f172a]">
              🪅
            </div>
            <h4 className="text-lg font-black text-slate-900">Non-Toxic Solid Maple</h4>
            <p className="text-xs font-bold text-slate-700 leading-relaxed">
              Crafted from sustainably sourced solid beech and maple, dip-dyed in water-based non-toxic vegetable inks.
            </p>
          </div>

          <div className="bg-rose-100 rounded-3xl p-6 border-3 border-slate-900 shadow-[6px_6px_0_#0f172a] space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-400 border-2 border-slate-900 flex items-center justify-center text-2xl shadow-[2px_2px_0_#0f172a]">
              🧸
            </div>
            <h4 className="text-lg font-black text-slate-900">Spatial Perception</h4>
            <p className="text-xs font-bold text-slate-700 leading-relaxed">
              Standardized 4cm modular units encourage proportional reasoning, balance intuition, and sensory feedback.
            </p>
          </div>

          <div className="bg-sky-100 rounded-3xl p-6 border-3 border-slate-900 shadow-[6px_6px_0_#0f172a] space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-400 border-2 border-slate-900 flex items-center justify-center text-2xl shadow-[2px_2px_0_#0f172a]">
              ⭐
            </div>
            <h4 className="text-lg font-black text-slate-900">Open-Ended Play</h4>
            <p className="text-xs font-bold text-slate-700 leading-relaxed">
              No prescriptive rules or battery-operated beeps. Pure analog imagination that grows alongside childhood.
            </p>
          </div>
        </section>
      </main>

      {/* Playful Footer */}
      <footer className="mt-16 bg-slate-900 text-amber-100 py-10 px-6 border-t-4 border-amber-400">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <p className="text-lg font-black text-rose-400 flex items-center justify-center md:justify-start gap-2">
              <span>🤹</span> Made with Joy & Kinetic Delight
            </p>
            <p className="text-xs text-slate-400">Blockiverse Wooden Toy Co. • Certified Safe & Childlike</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-slate-800 text-amber-300 font-black px-4 py-2 rounded-xl border border-slate-700">
              v4.2.0 • Playful-2 Engine
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
