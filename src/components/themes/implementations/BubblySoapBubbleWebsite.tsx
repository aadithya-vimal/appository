'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Volume2, Wind, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FloatingBubble {
  id: number;
  size: number;
  x: number;
  y: number;
  delay: number;
  popped: boolean;
}

export const BubblySoapBubbleWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [bubbles, setBubbles] = useState<FloatingBubble[]>([
    { id: 1, size: 90, x: 20, y: 30, delay: 0, popped: false },
    { id: 2, size: 120, x: 70, y: 20, delay: 1, popped: false },
    { id: 3, size: 75, x: 45, y: 60, delay: 2, popped: false },
    { id: 4, size: 140, x: 80, y: 70, delay: 0.5, popped: false },
    { id: 5, size: 60, x: 15, y: 75, delay: 1.5, popped: false },
  ]);
  const [popCount, setPopCount] = useState(0);

  const popBubble = (id: number) => {
    setBubbles(prev =>
      prev.map(b => (b.id === id ? { ...b, popped: true } : b))
    );
    setPopCount(c => c + 1);
  };

  const blowNewBubbles = () => {
    const newB: FloatingBubble[] = Array.from({ length: 6 }).map((_, idx) => ({
      id: Date.now() + idx,
      size: 50 + Math.floor(Math.random() * 90),
      x: 10 + Math.floor(Math.random() * 80),
      y: 15 + Math.floor(Math.random() * 70),
      delay: Math.random() * 2,
      popped: false,
    }));
    setBubbles(newB);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-pink-50 to-indigo-100 text-slate-800 font-sans selection:bg-cyan-200 overflow-x-clip relative">
      <ThemeNavbar slug="bubble" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/50 backdrop-blur-md border-b border-white/80 px-6 py-4 shadow-xs">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 hover:bg-white text-sky-800 font-bold text-xs shadow-xs transition-colors"
            >
              <ArrowLeft size={14} /> Themes
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl animate-spin" style={{ animationDuration: '10s' }}>🫧</span>
              <div>
                <h1 className="text-lg font-black text-sky-950 tracking-tight">BubbleSphere</h1>
                <p className="text-xs text-sky-600 font-medium">Iridescent Surface Tension & Soap Float Physics</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-sky-700 bg-sky-100 px-3 py-1.5 rounded-full border border-sky-200">
              🫧 {popCount} Popped!
            </span>
            <button
              onClick={blowNewBubbles}
              className="px-4 py-1.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5"
            >
              <Wind size={14} /> Blow Bubbles
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Bubble Chamber */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        <section className="bg-white/40 backdrop-blur-xl rounded-3xl p-8 border border-white/80 shadow-[0_8px_30px_rgba(0,0,0,0.04)] relative min-h-[420px] overflow-hidden">
          <div className="max-w-xl space-y-3 relative z-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
              <Sparkles size={14} /> Floating Thin-Film Interference
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">
              Hover & pop translucent soap spheres!
            </h2>
            <p className="text-xs md:text-sm text-slate-600 font-medium">
              Shimmering reflections, rainbow caustics, and delicate kinetic bounce in a tranquil physics space.
            </p>
          </div>

          {/* Floating Soap Bubbles */}
          <div className="absolute inset-0 pointer-events-none">
            {bubbles.map(b =>
              !b.popped ? (
                <div
                  key={b.id}
                  onClick={() => popBubble(b.id)}
                  style={{
                    width: `${b.size}px`,
                    height: `${b.size}px`,
                    left: `${b.x}%`,
                    top: `${b.y}%`,
                  }}
                  className="absolute pointer-events-auto cursor-pointer rounded-full bg-gradient-to-tr from-pink-300/30 via-cyan-200/40 to-yellow-200/30 backdrop-blur-xs border-2 border-white/80 shadow-[inset_0_4px_12px_rgba(255,255,255,0.9),0_10px_25px_rgba(56,189,248,0.2)] hover:scale-110 active:scale-90 transition-all duration-300 flex items-center justify-center group"
                >
                  <div className="w-1/3 h-1/3 rounded-full bg-white/70 absolute top-2 left-2 blur-[1px]" />
                  <span className="text-[10px] font-bold text-sky-800 opacity-0 group-hover:opacity-100 transition-opacity">
                    POP!
                  </span>
                </div>
              ) : null
            )}
          </div>
        </section>

        {/* Bubble Properties Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 border border-white/80 shadow-xs space-y-2">
            <span className="text-2xl">🌈</span>
            <h4 className="text-base font-black text-slate-900">Iridescent Thin Film</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Constructive interference between light waves reflected off internal and external soap film surfaces.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 border border-white/80 shadow-xs space-y-2">
            <span className="text-2xl">🫧</span>
            <h4 className="text-base font-black text-slate-900">Minimal Surface Energy</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Spherical geometry naturally minimizes surface area under uniform internal gas pressure.
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 border border-white/80 shadow-xs space-y-2">
            <span className="text-2xl">💨</span>
            <h4 className="text-base font-black text-slate-900">Micro-Caustic Radiance</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Gentle lens curvature creates soft animated caustics on underlying backdrop cards.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="bubble" footerNote={"Float softly, shine brightly • Theme: Bubble"} />
    </div>
  );
};
