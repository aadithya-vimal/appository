"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Droplet, Sun, Wind, Sparkles, Monitor, Disc, Compass, Volume2, Shield } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const FrutigerAeroAquaGloss2000sOSWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [activeWindow, setActiveWindow] = useState<'mediaPlayer' | 'aurora' | 'ecoSphere'>('mediaPlayer');
  const [glassTransparency, setGlassTransparency] = useState(85);

  return (
    <div className={`relative min-h-screen bg-gradient-to-b from-[#3A88E9] via-[#6DC9EE] to-[#A3E57B] text-[#0A2540] font-sans selection:bg-[#00B4D8] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="2000s-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Aero Glass Bar */}
      <header className="bg-white/40 backdrop-blur-md border-b border-white/60 shadow-lg px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00FFFF] to-[#0077B6] flex items-center justify-center text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_4px_8px_rgba(0,119,182,0.3)]">
              <Droplet className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h1 className="text-2xl font-black italic tracking-tight text-[#0A2540] drop-shadow-sm">
                AQUA OS &bull; 2006
              </h1>
              <p className="text-xs text-blue-900 font-semibold">Frutiger Aero &bull; Skeuomorphic Gloss &amp; Aurora Glass</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex bg-white/50 backdrop-blur-sm rounded-full p-1 border border-white/80 shadow-sm text-xs font-bold">
              <button
                onClick={() => setActiveWindow('mediaPlayer')}
                className={`px-3 py-1 rounded-full transition-all ${activeWindow === 'mediaPlayer' ? 'bg-gradient-to-b from-[#00C2CB] to-[#0077B6] text-white shadow-md' : 'text-[#0A2540] hover:bg-white/40'}`}
              >
                🎵 Media Center
              </button>
              <button
                onClick={() => setActiveWindow('aurora')}
                className={`px-3 py-1 rounded-full transition-all ${activeWindow === 'aurora' ? 'bg-gradient-to-b from-[#00C2CB] to-[#0077B6] text-white shadow-md' : 'text-[#0A2540] hover:bg-white/40'}`}
              >
                🌌 Aurora Theme
              </button>
              <button
                onClick={() => setActiveWindow('ecoSphere')}
                className={`px-3 py-1 rounded-full transition-all ${activeWindow === 'ecoSphere' ? 'bg-gradient-to-b from-[#00C2CB] to-[#0077B6] text-white shadow-md' : 'text-[#0A2540] hover:bg-white/40'}`}
              >
                🌱 Eco-Futurism
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Aero Desktop Experience */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Floating Glass Windows */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-3xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all hover:scale-[1.02]">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0077B6] via-[#00B4D8] to-[#90E0EF] flex items-center justify-center text-white mb-4 shadow-[0_4px_12px_rgba(0,180,216,0.5)]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black text-[#0A2540] mb-2">Liquid Aqua Buttons</h2>
            <p className="text-xs text-blue-950 font-medium leading-relaxed mb-4">
              Glistening glossy highlights, jelly pill widgets, and water ripple tactile reflections on every interactive element.
            </p>
            <button className="w-full py-2.5 rounded-full bg-gradient-to-b from-[#67D4FF] via-[#0288D1] to-[#01579B] text-white font-bold text-xs shadow-[inset_0_2px_2px_rgba(255,255,255,0.8),0_4px_8px_rgba(2,136,209,0.4)] active:scale-95">
              Launch Aqua Engine
            </button>
          </div>

          <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-3xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all hover:scale-[1.02]">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2EC4B6] via-[#CBF3F0] to-[#FFFFFF] flex items-center justify-center text-[#0A2540] mb-4 shadow-[0_4px_12px_rgba(46,196,182,0.4)]">
              <Sun className="w-6 h-6 text-amber-500" />
            </div>
            <h2 className="text-xl font-black text-[#0A2540] mb-2">Eco-Futurism Skies</h2>
            <p className="text-xs text-blue-950 font-medium leading-relaxed mb-4">
              Pristine blue skies, wind turbines, lush green grassy hills, floating bubbles, and sunny optimism of early broadband internet.
            </p>
            <div className="bg-white/60 rounded-xl p-2.5 text-[11px] font-bold text-blue-900 border border-white/70">
              🌿 Clean Air Quality Index: 100% Optimum
            </div>
          </div>

          <div className="bg-white/50 backdrop-blur-xl border border-white/80 rounded-3xl p-6 shadow-[0_20px_40px_rgba(0,0,0,0.1),inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all hover:scale-[1.02]">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7B2CBF] via-[#9D4EDD] to-[#E0AAFF] flex items-center justify-center text-white mb-4 shadow-[0_4px_12px_rgba(157,78,221,0.4)]">
              <Disc className="w-6 h-6 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <h2 className="text-xl font-black text-[#0A2540] mb-2">Windows Media Player 11</h2>
            <p className="text-xs text-blue-950 font-medium leading-relaxed mb-4">
              Ribbon visualizers, CD ripping in WMA lossless, translucent glass volume sliders, and 3D album cover carousel stack.
            </p>
            <div className="bg-white/60 rounded-xl p-2.5 text-[11px] font-bold text-purple-900 border border-white/70">
              🎵 Now Playing: Timbaland &mdash; Apologize (Feat. OneRepublic)
            </div>
          </div>
        </section>

        {/* Windows Vista / 7 Style Glass Sidebar Gadget */}
        <section className="bg-gradient-to-r from-white/60 to-white/30 backdrop-blur-2xl border border-white/90 rounded-3xl p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <span className="text-xs uppercase font-black tracking-widest text-[#0077B6]">Aero Glass Transparency</span>
              <h3 className="text-2xl md:text-3xl font-black text-[#0A2540] mt-1">
                DirectX 9 Pixel Shader 2.0 Real-Time Blur
              </h3>
              <p className="text-xs text-blue-900 mt-2 max-w-xl">
                True hardware-accelerated desktop compositing engine with frosted glass window borders and smooth minimize animations.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-white/70 backdrop-blur-md px-5 py-3 rounded-2xl border border-white">
              <span className="text-xs font-bold text-blue-950">Glass Opacity:</span>
              <input
                type="range"
                min="30"
                max="100"
                value={glassTransparency}
                onChange={(e) => setGlassTransparency(Number(e.target.value))}
                className="w-32 accent-[#00B4D8]"
              />
              <span className="text-xs font-mono font-bold">{glassTransparency}%</span>
            </div>
          </div>
        </section>
      </main>

      {/* Aero Taskbar Footer */}
      </div>
      <ThemeEcosystemSuite slug="2000s-2" footerNote={"© 2006 Frutiger Aero Computing Corporation · Genuine OS License Windows Security Center: Protected"} />
    </div>
  );
};

export default FrutigerAeroAquaGloss2000sOSWebsite;
