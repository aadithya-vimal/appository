"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Code2, Sparkles, Compass, Sliders, Play } from "lucide-react";

export const GenerativeCanvasFlowWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [particles, setParticles] = useState(10000);

  return (
    <div className="relative min-h-screen w-full bg-[#070A10] text-[#EDE9FE] font-mono selection:bg-[#10B981] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#10B981] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#10B981]"
        >
          ← APPOSITORY // P5JS-PERLIN-FLOW
        </a>
      )}

      {/* Generative flow field canvas */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#10B981] bg-[#0E1420] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(16,185,129,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#10B981] uppercase tracking-[0.3em] font-black border-b border-emerald-950 pb-3">
            <span>CASEY REAS // PROCESSING &amp; P5.JS PERLIN NOISE VECTOR FIELD</span>
            <span className="text-[#06B6D4]">EMERGENT CODE // ZERO PRE-RENDERED ASSETS</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Perlin Flow &amp;<br /><span className="text-[#10B981]">Vector Fields</span>
              </h1>
              <p className="text-xs sm:text-sm text-emerald-300/70 max-w-md leading-relaxed font-sans pt-2">
                Ten thousand autonomous mathematical agents reading directional force vectors from continuous 2D Perlin noise coordinate grids, drawing intricate ribbons of emergent complexity.
              </p>
            </div>

            {/* Interactive Particle Count */}
            <div className="p-4 bg-[#141C2B] border border-emerald-800 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase block">ACTIVE PARTICLES</span>
              <div className="text-3xl font-black text-white">{particles.toLocaleString()}</div>
              <button
                onClick={() => setParticles((p) => (p >= 20000 ? 5000 : p + 5000))}
                className="px-4 py-2 bg-[#10B981] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                ADD PARTICLES (+5K)
              </button>
            </div>
          </div>
        </header>

        {/* Generative Algorithm Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "OCTAVES = 4", label: "Perlin Noise Octaves", sub: "Multi-Scale Turbulence" },
            { metric: "TAU (2π)", label: "Angle Mapping", sub: "Continuous Trigonometry" },
            { metric: "60 FPS", label: "Canvas Frame Rate", sub: "WebGL 2.0 Transform Feedback" },
            { metric: "DETERMINISTIC", label: "PRNG Random Seed", sub: "Cryptographic Reproducibility" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0E1420] border border-emerald-900/60 space-y-1">
              <span className="text-[10px] text-[#10B981] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-emerald-400/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Generative Code Rules */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              rule: "RULE 01 // AUTONOMOUS AGENTS",
              desc: "Each particle maintains its own position and velocity vectors, steering smoothly toward local flow field force angles.",
            },
            {
              rule: "RULE 02 // SUBTLE ACCUMULATION",
              desc: "Drawing with ultra-low opacity (alpha = 0.03) so dense particle highways slowly build up luminous celestial filament highways.",
            },
            {
              rule: "RULE 03 // PERIODIC BOUNDARIES",
              desc: "When particles drift off the screen borders, they wrap around to random opposite positions, maintaining constant global visual density.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E1420] border border-emerald-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.rule}</h3>
              <p className="text-xs text-emerald-300/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-500/50 uppercase tracking-widest font-bold">
          <span>ALGORITHMIC ART IS NOT CREATED // IT IS GROWN FROM RULES</span>
          <span>WRITTEN IN JAVASCRIPT / P5.JS ENGINE</span>
        </footer>
      </div>
    </div>
  );
};
