'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Headphones, Radio, Users, Sparkles, MessageCircle, Mic, Heart } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AudioLounge {
  id: string;
  name: string;
  topic: string;
  activeListeners: number;
  host: string;
  avatarHost: string;
  tags: string[];
  gradientBg: string;
}

const LOUNGES: AudioLounge[] = [
  {
    id: 'l1',
    name: 'Midnight Chill Beats & Synthwave',
    topic: 'Creative Flow / Late Night Coding Session',
    activeListeners: 142,
    host: 'Anya Vibe',
    avatarHost: '🎧👩‍💻',
    tags: ['Lofi', 'Focus', 'NoMic'],
    gradientBg: 'from-indigo-600/30 to-purple-600/30 border-purple-500/40',
  },
  {
    id: 'l2',
    name: 'Indie Game Dev Devlog Live',
    topic: 'Shader Optimization & Procedural Audio Design',
    activeListeners: 88,
    host: 'Liam Pixels',
    avatarHost: '🎮👨‍🎨',
    tags: ['GameDev', 'OpenMic', 'Tech'],
    gradientBg: 'from-sky-600/30 to-cyan-600/30 border-cyan-500/40',
  },
  {
    id: 'l3',
    name: 'Specialty Coffee & Vinyl Records',
    topic: 'Pour-Over Ratios & Japanese Jazz Fusion',
    activeListeners: 65,
    host: 'Kenji Roast',
    avatarHost: '☕🎷',
    tags: ['Coffee', 'Jazz', 'Chill'],
    gradientBg: 'from-amber-600/30 to-orange-600/30 border-amber-500/40',
  },
];

export const VibeCircleSpatialSocialWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeLoungeIndex, setActiveLoungeIndex] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [reactionHearts, setReactionHearts] = useState(24);

  const selectedLounge = LOUNGES[activeLoungeIndex];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="social-app" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl animate-pulse">🟣</span>
              <div>
                <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                  VIBECIRCLE
                </h1>
                <p className="text-xs text-purple-400 font-medium">Spatial Audio & Micro-Community Lounges</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMicActive(!micActive)}
              className={`px-4 py-1.5 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all ${
                micActive ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Mic size={14} /> {micActive ? 'Mic Active' : 'Muted'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Social Lounge Space */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Active Stage Lounge */}
        <section className={`bg-gradient-to-br ${selectedLounge.gradientBg} rounded-3xl p-8 md:p-12 border shadow-2xl relative overflow-hidden space-y-6`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-bold border border-purple-500/30 flex items-center gap-1">
                  <Radio size={13} className="text-rose-400 animate-pulse" /> LIVE SPATIAL LOUNGE
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Users size={13} /> {selectedLounge.activeListeners} Listening
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                {selectedLounge.name}
              </h2>

              <p className="text-sm text-slate-300 font-medium">
                {selectedLounge.topic}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {selectedLounge.tags.map(t => (
                  <span key={t} className="text-xs font-semibold bg-slate-900/60 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-700">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Host Avatar Card */}
            <div className="bg-slate-900/80 rounded-3xl p-6 border border-slate-700 text-center space-y-3 w-full sm:min-w-[200px]">
              <div className="text-5xl">{selectedLounge.avatarHost}</div>
              <div>
                <p className="text-sm font-bold text-white">{selectedLounge.host}</p>
                <p className="text-xs text-purple-400">Lounge Host</p>
              </div>
              <button
                onClick={() => setReactionHearts(h => h + 1)}
                className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <Heart size={14} className="fill-white" /> Send Love ({reactionHearts})
              </button>
            </div>
          </div>
        </section>

        {/* All Lounges Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Headphones size={20} className="text-purple-400" /> Active Audio Channels
            </h3>
            <span className="text-xs text-slate-400">Click to tune your spatial receiver</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LOUNGES.map((lounge, idx) => (
              <div
                key={lounge.id}
                onClick={() => setActiveLoungeIndex(idx)}
                className={`p-6 rounded-3xl border-2 cursor-pointer transition-all ${
                  activeLoungeIndex === idx
                    ? 'bg-slate-900 border-purple-500 shadow-lg shadow-purple-500/20'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-3xl">{lounge.avatarHost}</span>
                  <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                    <Users size={12} /> {lounge.activeListeners}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white mb-1">{lounge.name}</h4>
                <p className="text-xs text-slate-400 mb-3 line-clamp-2">{lounge.topic}</p>
                <div className="text-[11px] text-purple-400 font-medium">Host: {lounge.host}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="social-app" footerNote={"VibeCircle Spatial Audio Social Collective • Theme: Social App"} />
    </div>
  );
};
