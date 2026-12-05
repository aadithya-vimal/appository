"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, ArrowRight, TrendingUp, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernGradientWebsiteProps {
  isStandalone?: boolean;
}

export const ModernGradientWebsite: React.FC<ModernGradientWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#06070E] text-white font-sans selection:bg-[#7C3AED] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="modern-gradient" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Ambient gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-violet-600/30 to-blue-600/20 blur-3xl" style={{ top: '-10%', left: '-10%' }} />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-blue-600/20 to-cyan-400/15 blur-3xl" style={{ bottom: '5%', right: '10%' }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 shadow-2xl space-y-6">
          <div className="text-xs font-mono text-violet-300 font-bold uppercase tracking-widest">
            CONTEMPORARY GRADIENT SYSTEMS · LUSH CHROMATIC DEPTH
          </div>
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-violet-200 to-blue-300 bg-clip-text text-transparent">
            Lush Gradient UI
          </h1>
          <p className="text-sm text-white/60 max-w-xl leading-relaxed">
            Multi-stop perceptually-uniform gradient meshes, ambient glow orbs, glass morphology, and chromatic depth through layered translucency.
          </p>
          <button className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-violet-500/30">
            Explore System →
          </button>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { label: "Mesh Gradients", color: "from-violet-500/20 to-blue-500/20", border: "border-violet-500/30", desc: "Multi-point gradient fields with natural color blending." },
            { label: "Ambient Orbs", color: "from-blue-500/20 to-cyan-500/20", border: "border-blue-500/30", desc: "Soft radial glows creating spatial atmospheric depth." },
            { label: "Chromatic Glass", color: "from-cyan-500/20 to-emerald-500/20", border: "border-cyan-500/30", desc: "Translucent frosted surfaces tinted by underlying gradient." }
          ].map((item, i) => (
            <div key={i} className={`p-6 rounded-2xl bg-gradient-to-br ${item.color} border ${item.border} backdrop-blur-sm space-y-2`}>
              <h3 className="font-bold text-white text-base">{item.label}</h3>
              <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-gradient" />
    </div>
  );
};
