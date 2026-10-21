"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shuffle, RotateCw, Layers, Zap } from "lucide-react";

interface AbstractUIWebsiteProps {
  isStandalone?: boolean;
}

export const AbstractUIWebsite: React.FC<AbstractUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [seed, setSeed] = useState(0);

  const colors = [
    ["#FF6B6B", "#4ECDC4", "#FFE66D"],
    ["#A855F7", "#22D3EE", "#FB923C"],
    ["#34D399", "#F472B6", "#FBBF24"],
  ];
  const palette = colors[seed % colors.length];

  return (
    <div className="relative min-h-screen w-full bg-[#0B0C12] text-[#F0F4FF] font-sans selection:bg-[#A855F7] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-mono font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md border border-white/20"
        >
          ← APPOSITORY // ABSTRACT
        </a>
      )}

      {/* Generative Abstract Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: palette[0], top: '5%', left: '10%' }} />
        <div className="absolute w-96 h-96 rounded-full opacity-15 blur-3xl" style={{ background: palette[1], bottom: '10%', right: '5%' }} />
        <div className="absolute w-48 h-48 rounded-full opacity-20 blur-2xl" style={{ background: palette[2], top: '40%', left: '60%' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono text-white/60 font-bold uppercase tracking-widest">
              NON-REPRESENTATIONAL VISUAL LANGUAGE · KANDINSKY 2.0
            </span>
            <button
              onClick={() => setSeed(s => s + 1)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Shuffle className="w-4 h-4 text-white" />
            </button>
          </div>
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight text-white">
            Abstract Expression
          </h1>
          <p className="text-xs sm:text-sm text-white/70 max-w-xl leading-relaxed">
            UI freed from literal representation: color fields, motion primitives, gestural strokes, and chromatic tension governing spatial hierarchy.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { title: "Chromatic Field", desc: "Pure color areas establishing emotional tone without representational content." },
            { title: "Gestural Mark", desc: "Dynamic brush-stroke energy transferred to UI transition choreography." },
            { title: "Spatial Tension", desc: "Competing visual forces generating perceptual depth without literal 3D." }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-2" style={{ borderColor: `${palette[i % 3]}33` }}>
              <div className="w-10 h-2 rounded-full mb-3" style={{ background: palette[i % 3] }} />
              <h3 className="font-bold text-white text-base">{item.title}</h3>
              <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
