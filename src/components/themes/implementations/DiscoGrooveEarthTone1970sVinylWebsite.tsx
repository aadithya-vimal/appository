"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Radio, Flame, Sparkles, Volume2, Mic, Music, Sliders } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DiscoGrooveEarthTone1970sVinylWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [bpm, setBpm] = useState(124);
  const [activeChannel, setActiveChannel] = useState<'funk' | 'studio54' | 'analogSynth'>('studio54');

  return (
    <div className={`relative min-h-screen bg-[#381D0B] text-[#F3E5AB] font-sans selection:bg-[#E25822] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="1970s" isStandalone={isStandalone} />
      <div id="hero">
      {/* 70s Striped Header with Warm Earth Hues */}
      <header className="border-b-8 border-[#1A0B02] bg-[#241105]">
        {/* Classic 70s Multi-stripe banner (Mustard, Orange, Rust, Brown) */}
        <div className="h-2 bg-[#F7B32B]" />
        <div className="h-2 bg-[#E25822]" />
        <div className="h-2 bg-[#8B263E]" />
        <div className="h-2 bg-[#4A192C]" />

        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#E25822] text-white rounded-full text-xs font-black uppercase tracking-wider mb-3">
              <Disc className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} /> 120 BPM &bull; Studio 54 &bull; Cassette Deck
            </div>
            <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase text-[#F7B32B] font-serif">
              SOUL DISCO 77
            </h1>
            <p className="text-sm md:text-base text-[#D4B28C] mt-1 font-medium max-w-xl">
              Analog 24-Track Tape, Minimoog Basslines, Bellbottom Corduroy, and Glitter Mirrorball Rhythms.
            </p>
          </div>

          {/* Turntable BPM Pitch Control */}
          <div className="bg-[#1A0B02] border-4 border-[#F7B32B] p-5 rounded-2xl shadow-[6px_6px_0px_#E25822] text-center">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#F7B32B] block mb-1">Technics SL-1200 Pitch</span>
            <div className="text-3xl font-black font-mono text-white mb-2">{bpm} BPM</div>
            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setBpm(b => Math.max(100, b - 2))}
                className="px-3 py-1 bg-[#8B263E] hover:bg-[#A3304B] text-white rounded font-mono text-xs font-bold"
              >
                -2%
              </button>
              <button
                onClick={() => setBpm(124)}
                className="px-3 py-1 bg-[#E25822] hover:bg-[#F26A33] text-white rounded font-mono text-xs font-bold"
              >
                RESET
              </button>
              <button
                onClick={() => setBpm(b => Math.min(145, b + 2))}
                className="px-3 py-1 bg-[#8B263E] hover:bg-[#A3304B] text-white rounded font-mono text-xs font-bold"
              >
                +2%
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Experience */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Studio 54 Channel Selector */}
        <div className="flex flex-wrap gap-4 justify-center">
          {[
            { id: 'studio54', label: '🪩 Studio 54 Dancefloor', desc: 'Chic, Donna Summer & Giorgio Moroder strings' },
            { id: 'funk', label: '🎸 Parliament P-Funk Mothership', desc: 'Slap bass, clavinet & brass horn stabs' },
            { id: 'analogSynth', label: '🎹 Krautrock & Moog Modular', desc: 'Tangerine Dream & Kraftwerk sequencers' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveChannel(tab.id as any)}
              className={`px-5 py-3 rounded-2xl font-bold text-sm transition-all border-2 ${
                activeChannel === tab.id
                  ? 'bg-[#F7B32B] text-[#241105] border-white shadow-[4px_4px_0px_#E25822]'
                  : 'bg-[#241105] text-[#D4B28C] border-[#8B263E] hover:bg-[#321A0A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Feature Cards in Vintage Earth Tones */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#482811] border-4 border-[#F7B32B] rounded-3xl p-6 shadow-[6px_6px_0px_#1A0B02]">
            <div className="w-12 h-12 rounded-2xl bg-[#E25822] flex items-center justify-center text-white mb-4">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase text-[#F7B32B] mb-2">Neve 8078 Console</h3>
            <p className="text-xs text-[#E5D2BA] leading-relaxed">
              Warm transformer saturation, lush Class-A discrete preamps, and smooth inductor equalizers that defined 70s vinyl fidelity.
            </p>
          </div>

          <div className="bg-[#482811] border-4 border-[#E25822] rounded-3xl p-6 shadow-[6px_6px_0px_#1A0B02]">
            <div className="w-12 h-12 rounded-2xl bg-[#8B263E] flex items-center justify-center text-white mb-4">
              <Sparkles className="w-6 h-6 text-[#F7B32B]" />
            </div>
            <h3 className="text-xl font-black uppercase text-[#F7B32B] mb-2">12-Inch Extended Mix</h3>
            <p className="text-xs text-[#E5D2BA] leading-relaxed">
              Tom Moulton created the 12&quot; single with wider vinyl grooves, massive dynamic range, and extended 8-minute breakdown drops.
            </p>
          </div>

          <div className="bg-[#482811] border-4 border-[#8B263E] rounded-3xl p-6 shadow-[6px_6px_0px_#1A0B02]">
            <div className="w-12 h-12 rounded-2xl bg-[#F7B32B] flex items-center justify-center text-[#241105] mb-4">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase text-[#F7B32B] mb-2">Woodstock to CBGB</h3>
            <p className="text-xs text-[#E5D2BA] leading-relaxed">
              From yacht rock avocado-green shag carpets to Bowery punk rock sweat, the 70s birthed raw subcultural explosion.
            </p>
          </div>
        </section>

        {/* Vintage Hi-Fi Receiver Graphic */}
        <section className="bg-[#1A0B02] border-4 border-[#D4B28C] rounded-3xl p-8 text-[#F7B32B] shadow-[8px_8px_0px_#E25822]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#E25822]">Pioneer SX-1980 Stereo Receiver</span>
              <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mt-1">
                270 Watts Per Channel &bull; Walnut Woodgrain Enclosure
              </h2>
              <p className="text-xs font-mono text-[#D4B28C] mt-2">
                Dual illuminated VU meters with glowing amber backlit FM dial tuner.
              </p>
            </div>
            <div className="flex gap-3">
              <div className="w-16 h-16 rounded-full border-4 border-[#F7B32B] bg-[#381D0B] flex items-center justify-center font-mono font-bold text-xs text-white">
                BASS +6
              </div>
              <div className="w-16 h-16 rounded-full border-4 border-[#E25822] bg-[#381D0B] flex items-center justify-center font-mono font-bold text-xs text-white">
                TREBLE +4
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Retro Footer */}
      </div>
      <ThemeEcosystemSuite slug="1970s" footerNote={"© 1977 Casablanca Records · Pressed on 180g Heavyweight Vinyl Keep On Truckin' · All Rights Reserved"} />
    </div>
  );
};

export default DiscoGrooveEarthTone1970sVinylWebsite;
