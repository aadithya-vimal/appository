"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Sparkles, Compass, Sliders, Layers } from "lucide-react";

export const ElectricGradientFlowWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#030611] text-[#FAF5FF] font-sans selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#00F0FF] via-[#FF007F] to-[#00FF66] text-black text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:scale-105 transition-all shadow-[0_0_25px_rgba(0,240,255,0.7)]"
        >
          ← APPOSITORY // ELECTRIC-MESH-FLOW
        </a>
      )}

      {/* Floating hyper-saturated electric mesh background orbs */}
      <div className="fixed top-10 right-10 w-96 h-96 rounded-full bg-[#00F0FF]/25 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-10 left-10 w-96 h-96 rounded-full bg-[#FF007F]/25 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="border border-white/20 rounded-[36px] bg-white/[0.04] backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#00F0FF] uppercase tracking-[0.3em] font-bold border-b border-white/10 pb-3">
            <span>MULTI-STOP ELECTRIC MESH GRADIENTS // HARDWARE GPU SHADER INTERPOLATION</span>
            <span className="text-[#FF007F]">WIDE-GAMUT DCI-P3 / REC.2020</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#FF007F] to-[#00FF66] drop-shadow-[0_0_35px_rgba(0,240,255,0.4)] leading-none">
            Electric Cyan &amp;<br />Laser Magenta
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-light">
            Hyper-saturated multi-point bezier control mesh gradients dynamically blending between high-voltage cyan, radioactive magenta, and laser lime on liquid obsidian glass.
          </p>
        </header>

        {/* 4 Electric Gradient Swatches */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { name: "CYAN VOLTAGE", grad: "from-[#00F0FF] to-[#3B82F6]", hex: "#00F0FF ➔ #3B82F6" },
            { name: "LASER MAGENTA", grad: "from-[#FF007F] to-[#A855F7]", hex: "#FF007F ➔ #A855F7" },
            { name: "RADIOACTIVE LIME", grad: "from-[#00FF66] to-[#00F0FF]", hex: "#00FF66 ➔ #00F0FF" },
            { name: "SOLAR FLARE", grad: "from-[#FF4500] to-[#FFD700]", hex: "#FF4500 ➔ #FFD700" },
          ].map((swatch, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <div className={`h-12 rounded-xl bg-gradient-to-r ${swatch.grad} shadow-lg`} />
              <div className="text-xs font-black uppercase text-white">{swatch.name}</div>
              <div className="text-[10px] text-slate-400 font-mono">{swatch.hex}</div>
            </div>
          ))}
        </div>

        {/* CSS Mesh Gradient Architecture */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              technique: "CONIC ANGLE INTERPOLATION",
              desc: "Rotating sweeping gradient arcs around offset focal centers to produce smooth continuous liquid transitions without banding.",
            },
            {
              technique: "OKLCH COLOR SPACE MATH",
              desc: "Perceptually uniform lightness and chroma calculations eliminating gray muddy dead zones between opposing complementary hues.",
            },
            {
              technique: "HARDWARE GPU COMPOSITING",
              desc: "60 FPS hardware accelerated WebGL fragment shader execution calculating million-pixel gradient vectors in real time.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl space-y-2 hover:border-[#00F0FF] transition-colors"
            >
              <h3 className="text-base font-semibold text-white">{card.technique}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>HIGH DYNAMIC RANGE (HDR) COLOR DISPLAY CAPABLE</span>
          <span>THE FUTURE OF CHROMATIC DIGITAL EXPRESSION</span>
        </footer>
      </div>
    </div>
  );
};
