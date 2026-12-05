'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Play, Music, Film, Sparkles, Volume2, RotateCcw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const VintageToonRubberhoseAnimationWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState(true);
  const [frameRate, setFrameRate] = useState<12 | 24>(12);
  const [pieEyeGag, setPieEyeGag] = useState(0);

  const gags = [
    '🎺 *BOOP DOOP DOOP* (Trombone Glissando)',
    '🍌 *WHOOPSIE DAISY* (Slips on Giant Banana)',
    '💣 *TICK TOCK... BOOM!* (Face Covered in Soot)',
    '🧤 *HONK HONK* (Stretchy White Glove Honk)',
  ];

  return (
    <div className="min-h-screen bg-[#FDF8E4] text-[#111111] font-mono selection:bg-[#111111] selection:text-[#FDF8E4] relative overflow-x-clip">
      <ThemeNavbar slug="cartoon" isStandalone={isStandalone} />
      <div id="hero">
      {/* Vintage CRT & Vignette Overlay */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.3)] z-40" />

      {/* Header */}
      <header className=" bg-[#FDF8E4]/95 border-b-4 border-[#111111] px-6 py-4 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] text-[#FDF8E4] font-black text-xs hover:scale-105 active:scale-95 transition-all shadow-[3px_3px_0_#d97706]"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-3xl animate-bounce">🎬</span>
              <div>
                <h1 className="text-xl font-black tracking-tight text-[#111111]">
                  INKPOT & TOON STUDIOS
                </h1>
                <p className="text-xs font-bold text-[#555555]">1930s Rubberhose Cel Animation & Soundies</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFrameRate(f => (f === 12 ? 24 : 12))}
              className="px-3.5 py-1.5 rounded-full border-2 border-[#111111] font-black text-xs bg-amber-300 text-[#111111] shadow-[2px_2px_0_#111111]"
            >
              {frameRate} FPS STEPPING
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio View */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Animated Theater Cel Stage */}
        <section className="bg-white rounded-3xl p-8 md:p-12 border-4 border-[#111111] shadow-[8px_8px_0_#111111] grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200 text-[#111111] text-xs font-black border-2 border-[#111111]">
              <Film size={14} /> Reel #104 • "Barnyard Ballyhoo"
            </span>
            <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight">
              Stretchy limbs, pie-cut eyes & big brass horns!
            </h2>
            <p className="text-sm font-bold text-[#444444] leading-relaxed">
              Every frame is inked on celluloid sheets with dip pens and thick black gouache. Physics are optional; rhythm is mandatory.
            </p>

            <div className="p-4 rounded-2xl bg-amber-100 border-2 border-[#111111] space-y-1">
              <p className="text-xs font-black uppercase text-[#111111]">Active Sound Gag FX:</p>
              <p className="text-sm font-black text-rose-600">{gags[pieEyeGag]}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setPieEyeGag(g => (g + 1) % gags.length)}
                className="px-5 py-2.5 rounded-full bg-[#111111] text-white font-black text-xs hover:bg-amber-500 hover:text-black transition-colors shadow-[3px_3px_0_#666666] active:translate-y-0.5"
              >
                🎺 Trigger Next Sound Gag
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-5 py-2.5 rounded-full bg-amber-300 text-black font-black text-xs border-2 border-black hover:bg-amber-400 shadow-[3px_3px_0_#111111] active:translate-y-0.5"
              >
                {isPlaying ? '⏸ Pause Cel Reel' : '▶ Play Cel Reel'}
              </button>
            </div>
          </div>

          {/* Rubberhose Character Box */}
          <div className="flex flex-col items-center justify-center p-8 bg-[#F5EED9] rounded-2xl border-4 border-[#111111] text-center space-y-4 shadow-inner">
            <div className={`text-8xl select-none cursor-pointer transition-transform duration-300 ${isPlaying ? 'animate-bounce' : ''}`}>
              🕺🧤
            </div>
            <p className="text-xs font-black uppercase tracking-widest text-[#111111]">
              "BARNABY THE BOUNCING BEAN"
            </p>
            <div className="flex items-center gap-2 text-[11px] font-bold text-[#666666]">
              <span>Hand-Drawn Inks</span> • <span>Optically Synchronized Soundtrack</span>
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border-3 border-[#111111] shadow-[5px_5px_0_#111111] space-y-2">
            <span className="text-3xl">👀</span>
            <h4 className="text-base font-black">Pie-Cut Eye Morphology</h4>
            <p className="text-xs font-bold text-[#555555] leading-relaxed">
              Distinctive wedge cuts in solid black pupils creating expressive focal tracking across slapstick sequences.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border-3 border-[#111111] shadow-[5px_5px_0_#111111] space-y-2">
            <span className="text-3xl">🧤</span>
            <h4 className="text-base font-black">Three-Fingered Gloves</h4>
            <p className="text-xs font-bold text-[#555555] leading-relaxed">
              Simplified anatomy designed for lightning-fast turnaround times on high-volume hand-drawn theatrical shorts.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border-3 border-[#111111] shadow-[5px_5px_0_#111111] space-y-2">
            <span className="text-3xl">🥁</span>
            <h4 className="text-base font-black">Mickey Mousing</h4>
            <p className="text-xs font-bold text-[#555555] leading-relaxed">
              Every on-screen footstep, tumble, and stretch meticulously aligned to orchestral percussion rhythms.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="cartoon" footerNote={"THAT'S ALL FOLKS! • Rubberhose Animation Archive • Theme: Cartoon"} />
    </div>
  );
};
