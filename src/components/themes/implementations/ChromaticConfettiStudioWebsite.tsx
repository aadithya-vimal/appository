'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Palette, Sparkles, Sliders, RefreshCw, Copy, Check } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ColorSwatch {
  name: string;
  hex: string;
  textDark: boolean;
}

const PALETTES: Record<string, ColorSwatch[]> = {
  fiesta: [
    { name: 'Vibrant Magenta', hex: '#FF007F', textDark: false },
    { name: 'Electric Mango', hex: '#FF8800', textDark: true },
    { name: 'Lemon Zing', hex: '#FFEA00', textDark: true },
    { name: 'Neon Emerald', hex: '#00E676', textDark: true },
    { name: 'Cyan Blast', hex: '#00E5FF', textDark: true },
    { name: 'Ultra Violet', hex: '#7C4DFF', textDark: false },
  ],
  circus: [
    { name: 'Cherry Red', hex: '#E53935', textDark: false },
    { name: 'Bright Tangerine', hex: '#FB8C00', textDark: true },
    { name: 'Canary Yellow', hex: '#FDD835', textDark: true },
    { name: 'Grass Green', hex: '#43A047', textDark: false },
    { name: 'Cobalt Blue', hex: '#1E88E5', textDark: false },
    { name: 'Deep Amethyst', hex: '#8E24AA', textDark: false },
  ],
  candyPop: [
    { name: 'Bubblegum Pink', hex: '#FF4081', textDark: false },
    { name: 'Peach Sorbet', hex: '#FFAB91', textDark: true },
    { name: 'Banana Milk', hex: '#FFF59D', textDark: true },
    { name: 'Mint Frost', hex: '#80CBC4', textDark: true },
    { name: 'Sky Slush', hex: '#81D4FA', textDark: true },
    { name: 'Grape Soda', hex: '#B39DDB', textDark: true },
  ],
};

export const ChromaticConfettiStudioWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeTheme, setActiveTheme] = useState<keyof typeof PALETTES>('fiesta');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [partyMode, setPartyMode] = useState(false);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  const currentColors = PALETTES[activeTheme];

  return (
    <div className="relative min-h-screen bg-slate-950 text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="colorful" isStandalone={isStandalone} />
      <div id="hero">
      {/* Chromatic Top Header */}
      <header className=" bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Themes
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 via-amber-400 to-cyan-400 p-0.5 shadow-md flex items-center justify-center">
                <Palette size={20} className="text-slate-950" />
              </div>
              <div>
                <h1 className="text-lg font-black tracking-wider bg-gradient-to-r from-pink-400 via-amber-300 to-cyan-400 bg-clip-text text-transparent">
                  CHROMATIC CONFETTI
                </h1>
                <p className="text-xs text-slate-400 font-medium">High-Saturation Multi-Chroma Design System</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPartyMode(!partyMode)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                partyMode
                  ? 'bg-gradient-to-r from-pink-500 to-amber-500 text-white shadow-lg shadow-pink-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Sparkles size={14} /> {partyMode ? 'Confetti Party ON!' : 'Party FX'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Palette Studio */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Banner */}
        <section className="relative rounded-3xl p-8 md:p-12 overflow-hidden border border-slate-800 bg-gradient-to-r from-purple-900/40 via-slate-900 to-pink-900/40 shadow-2xl">
          <div className="space-y-4 max-w-2xl relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30 text-xs font-bold">
              <Sparkles size={14} /> Maximum Spectrum Energy
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Color is joyful, loud, and unapologetic.
            </h2>
            <p className="text-sm text-slate-300 font-medium">
              Explore vibrant harmonized palettes with high luminous contrast, perfect for game UI, celebrations, and festive applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-6 relative z-10">
            {(Object.keys(PALETTES) as (keyof typeof PALETTES)[]).map(key => (
              <button
                key={key}
                onClick={() => setActiveTheme(key)}
                className={`px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                  activeTheme === key
                    ? 'bg-white text-slate-950 shadow-lg scale-105'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </section>

        {/* Color Palette Display */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <span>🌈</span> Active Chromatic Swatches ({currentColors.length})
            </h3>
            <span className="text-xs text-slate-400">Click any card to copy HEX</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {currentColors.map(color => (
              <div
                key={color.hex}
                onClick={() => copyToClipboard(color.hex)}
                style={{ backgroundColor: color.hex }}
                className={`h-48 rounded-2xl p-4 flex flex-col justify-between cursor-pointer transition-transform hover:-translate-y-2 shadow-lg ${
                  color.textDark ? 'text-slate-950' : 'text-white'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-black tracking-widest uppercase">SWATCH</span>
                  {copiedHex === color.hex ? <Check size={16} /> : <Copy size={16} />}
                </div>
                <div>
                  <p className="text-xs font-black leading-tight">{color.name}</p>
                  <p className="text-sm font-mono font-black mt-1">{color.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Colorful Showcase UI Component Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-6 text-white shadow-xl space-y-3">
            <span className="text-3xl">🪅</span>
            <h4 className="text-lg font-black">Fiesta Carnival UI</h4>
            <p className="text-xs text-pink-100 font-medium leading-relaxed">
              High emotional resonance components optimized for engagement, joy, and celebration.
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-slate-950 shadow-xl space-y-3">
            <span className="text-3xl">⚡</span>
            <h4 className="text-lg font-black">Electric Sunshine</h4>
            <p className="text-xs text-amber-950 font-semibold leading-relaxed">
              Dynamic warning and action badges that demand attention with warm, playful intensity.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-400 to-blue-600 rounded-3xl p-6 text-slate-950 shadow-xl space-y-3">
            <span className="text-3xl">🍧</span>
            <h4 className="text-lg font-black">Arctic Splash</h4>
            <p className="text-xs text-cyan-950 font-semibold leading-relaxed">
              Refreshing cool tones with neon saturation, balancing warmer carnival accents.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="colorful" footerNote={"🎨 Pure spectrum happiness • Theme: Colorful"} />
    </div>
  );
};
