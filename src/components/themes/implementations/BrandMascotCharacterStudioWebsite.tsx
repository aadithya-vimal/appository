'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Smile, Zap, RefreshCw, Layers, Sliders } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MascotPose {
  id: string;
  name: string;
  expression: string;
  tagline: string;
  avatar: string;
}

const POSES: MascotPose[] = [
  {
    id: 'p1',
    name: 'Excited Welcome',
    expression: 'Joyful & High Energy',
    tagline: 'Ready to build awesome things with you!',
    avatar: '🦊🎉',
  },
  {
    id: 'p2',
    name: 'Deep Thinking',
    expression: 'Analytical & Pensive',
    tagline: 'Calculating optimum design algorithms...',
    avatar: '🦊🧐',
  },
  {
    id: 'p3',
    name: 'Victory Cheer',
    expression: 'Triumphant & Proud',
    tagline: 'All tests passed with flying colors!',
    avatar: '🦊🏆',
  },
  {
    id: 'p4',
    name: 'Coffee Break',
    expression: 'Cozy & Relaxed',
    tagline: 'Refueling with hot cocoa & cinnamon.',
    avatar: '🦊☕',
  },
];

export const BrandMascotCharacterStudioWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activePoseIndex, setActivePoseIndex] = useState(0);
  const [mascotCostume, setMascotCostume] = useState<'casual' | 'astronaut' | 'wizard'>('casual');

  const activePose = POSES[activePoseIndex];

  return (
    <div className="relative min-h-screen bg-amber-500/10 text-slate-900 font-sans selection:bg-orange-300 overflow-x-clip">
      <ThemeNavbar slug="mascot" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/90 backdrop-blur-md border-b-2 border-orange-200 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-orange-100 hover:bg-orange-200 text-orange-950 font-black text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Themes
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🦊</span>
              <div>
                <h1 className="text-xl font-black text-orange-600 tracking-tight flex items-center gap-2">
                  PIXEL FOX STUDIO
                </h1>
                <p className="text-xs text-orange-800 font-bold">Brand Mascot & Character Expression Engine</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-orange-900 bg-orange-200/80 px-3 py-1.5 rounded-full border border-orange-300">
              FoxBot v3.0 Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Studio Area */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Interactive Mascot Stage */}
        <section className="bg-gradient-to-br from-orange-400 via-amber-300 to-yellow-300 rounded-3xl p-8 md:p-12 border-4 border-orange-600 shadow-[8px_8px_0_#c2410c] grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-orange-700 text-xs font-black shadow-xs">
              <Sparkles size={14} className="text-amber-500" /> Active Character State
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-950 leading-tight">
              {activePose.name}
            </h2>
            <p className="text-sm md:text-base font-bold text-orange-950">
              "{activePose.tagline}"
            </p>
            <p className="text-xs font-black uppercase tracking-wider text-orange-900">
              Expression: {activePose.expression}
            </p>

            <div className="flex gap-2 pt-2">
              {(['casual', 'astronaut', 'wizard'] as const).map(c => (
                <button
                  key={c}
                  onClick={() => setMascotCostume(c)}
                  className={`px-3.5 py-1.5 rounded-xl font-black text-xs uppercase border-2 border-slate-900 transition-all ${
                    mascotCostume === c
                      ? 'bg-white text-slate-950 shadow-[2px_2px_0_#0f172a]'
                      : 'bg-orange-200/70 text-orange-950 hover:bg-orange-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center bg-white/90 rounded-3xl p-8 border-4 border-slate-900 shadow-[6px_6px_0_#0f172a] text-center space-y-3">
            <div className="text-8xl hover:scale-125 transition-transform duration-200 select-none cursor-pointer">
              {activePose.avatar}
            </div>
            <p className="text-sm font-black text-slate-900">
              {mascotCostume === 'astronaut' && '🚀 Cosmic Helmet Equipped'}
              {mascotCostume === 'wizard' && '🪄 Arcane Robes Equipped'}
              {mascotCostume === 'casual' && '🧢 Everyday Hoodie'}
            </p>
          </div>
        </section>

        {/* Emotion Switcher Deck */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Smile size={20} className="text-orange-500" /> Expression & Pose Library
            </h3>
            <span className="text-xs text-orange-800 font-bold">Select pose to test interactions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {POSES.map((pose, idx) => (
              <div
                key={pose.id}
                onClick={() => setActivePoseIndex(idx)}
                className={`p-6 rounded-3xl border-3 cursor-pointer transition-all ${
                  activePoseIndex === idx
                    ? 'bg-white border-orange-500 shadow-[4px_4px_0_#ea580c]'
                    : 'bg-orange-100/50 border-orange-200 hover:bg-white'
                }`}
              >
                <div className="text-5xl mb-3">{pose.avatar}</div>
                <h4 className="text-base font-black text-slate-900">{pose.name}</h4>
                <p className="text-xs text-orange-700 font-bold mt-0.5">{pose.expression}</p>
                <p className="text-xs text-slate-600 mt-2 font-medium">{pose.tagline}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="mascot" footerNote={"Dynamic character identity & mascot empathy systems • Theme: Mascot"} />
    </div>
  );
};
