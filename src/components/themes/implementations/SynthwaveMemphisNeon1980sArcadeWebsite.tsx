"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gamepad2, Zap, Tv, Play, Trophy, Sparkles, Flame, Sliders } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SynthwaveMemphisNeon1980sArcadeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [highScore, setHighScore] = useState(999420);
  const [arcadeMode, setArcadeMode] = useState<'synthwave' | 'memphis' | 'vhs'>('synthwave');

  return (
    <div className={`relative min-h-screen bg-[#0E0720] text-[#00FFFF] font-sans selection:bg-[#FF007F] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="1980s" isStandalone={isStandalone} />
      <div id="hero">
      {/* Laser Grid Background Header */}
      <header className="relative bg-gradient-to-b from-[#1E0836] via-[#0E0720] to-[#0A0014] border-b-4 border-[#FF007F] p-8 md:p-14 overflow-hidden">
        {/* Wireframe Perspective Grid Simulation */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ff007f15_1px,transparent_1px),linear-gradient(to_bottom,#00ffff15_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FF007F] text-white rounded-full text-xs font-black uppercase tracking-widest mb-4 shadow-[0_0_15px_#FF007F]">
              <Zap className="w-4 h-4 fill-current" /> OUTRUN &bull; 1984 &bull; INSERT COIN
            </div>
            <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-[#FFF] via-[#00FFFF] to-[#FF007F] drop-shadow-[0_0_20px_rgba(255,0,127,0.8)]">
              NEON SYNTH 84
            </h1>
            <p className="text-sm md:text-lg font-bold text-pink-300 mt-2 max-w-xl">
              Yamaha DX7 FM synthesis, Memphis Group squiggles, neon wireframe horizons, and DeLorean speedometers.
            </p>
          </div>

          {/* Arcade High Score Screen */}
          <div className="bg-[#15002A] border-4 border-[#00FFFF] p-6 rounded-3xl shadow-[0_0_25px_rgba(0,255,255,0.4)] text-center">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#FFDF00] block mb-1">ALL-TIME HIGH SCORE</span>
            <div className="text-4xl font-black font-mono text-white tracking-widest drop-shadow-[0_0_10px_#00FFFF] mb-3">
              {highScore.toLocaleString()}
            </div>
            <button
              onClick={() => setHighScore(h => h + 5000)}
              className="px-5 py-2 bg-[#FF007F] hover:bg-[#FF1A8C] text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_0_12px_#FF007F] active:scale-95 transition-all"
            >
              🕹 Insert 25¢ Token
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Mode Selector */}
        <div className="flex flex-wrap gap-4 justify-center">
          {[
            { id: 'synthwave', label: '🌴 Synthwave Outrun', desc: 'Retrowave sunset & analog synthesizers' },
            { id: 'memphis', label: '📐 Memphis Milano', desc: 'Sottsass geometric patterns & pastel clashing' },
            { id: 'vhs', label: '📼 VHS Tracking Glitch', desc: 'Scanlines, magnetic tape & neon chrome' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setArcadeMode(tab.id as any)}
              className={`px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all border-2 ${
                arcadeMode === tab.id
                  ? 'bg-[#00FFFF] text-[#0E0720] border-white shadow-[0_0_15px_#00FFFF]'
                  : 'bg-[#15002A] text-pink-300 border-[#FF007F] hover:bg-[#25004A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 80s Cyber Features Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#15002A]/80 border-2 border-[#FF007F] rounded-3xl p-6 shadow-[0_0_15px_rgba(255,0,127,0.3)] backdrop-blur">
            <div className="w-12 h-12 rounded-2xl bg-[#FF007F] flex items-center justify-center text-white mb-4 shadow-[0_0_10px_#FF007F]">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase text-white mb-2">Arcade Cabinet Golden Age</h3>
            <p className="text-xs text-pink-200 leading-relaxed">
              CRT phosphors, dual joystick microswitches, vector wireframe monitors, and iconic side-art decals in dimly lit shopping malls.
            </p>
          </div>

          <div className="bg-[#15002A]/80 border-2 border-[#00FFFF] rounded-3xl p-6 shadow-[0_0_15px_rgba(0,255,255,0.3)] backdrop-blur">
            <div className="w-12 h-12 rounded-2xl bg-[#00FFFF] flex items-center justify-center text-[#0E0720] mb-4 shadow-[0_0_10px_#00FFFF]">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase text-white mb-2">Yamaha DX7 &amp; LinnDrum</h3>
            <p className="text-xs text-cyan-200 leading-relaxed">
              6-operator FM algorithms, digital Rhodes electric pianos, gated snare reverbs, and analog chorus pedals defining the decade&apos;s audio signature.
            </p>
          </div>

          <div className="bg-[#15002A]/80 border-2 border-[#FFDF00] rounded-3xl p-6 shadow-[0_0_15px_rgba(255,223,0,0.3)] backdrop-blur">
            <div className="w-12 h-12 rounded-2xl bg-[#FFDF00] flex items-center justify-center text-[#0E0720] mb-4 shadow-[0_0_10px_#FFDF00]">
              <Tv className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase text-white mb-2">MTV &amp; Max Headroom</h3>
            <p className="text-xs text-amber-200 leading-relaxed">
              24-hour music video broadcast network, cyberpunk virtual talk-show hosts, and neon laser beam opening idents.
            </p>
          </div>
        </section>

        {/* DeLorean 88 MPH Banner */}
        <section className="bg-gradient-to-r from-[#20003B] via-[#0E0720] to-[#20003B] border-4 border-[#00FFFF] rounded-3xl p-8 text-center shadow-[0_0_30px_rgba(0,255,255,0.3)]">
          <span className="text-xs font-mono uppercase tracking-widest text-[#FF007F]">TEMPORAL FLUX CAPACITOR STATUS</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mt-2">
            SPEED: 88.0 MPH &bull; 1.21 GIGAWATTS
          </h2>
          <p className="text-xs font-mono text-cyan-300 max-w-xl mx-auto mt-2">
            Target Destination: October 26, 1985 &mdash; Stainless Steel Bodywork &amp; Gullwing Doors Online.
          </p>
        </section>
      </main>

      {/* Retro 80s Footer */}
      </div>
      <ThemeEcosystemSuite slug="1980s" footerNote={"© 1984 Atari / Sega / Roland · MADE IN JAPAN · NTSC 60Hz GAME OVER — CONTINUE? 9..8..7.."} />
    </div>
  );
};

export default SynthwaveMemphisNeon1980sArcadeWebsite;
