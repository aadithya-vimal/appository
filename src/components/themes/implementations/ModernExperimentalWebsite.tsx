"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { FlaskConical, Shuffle, Sparkles, RotateCw } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernExperimentalWebsiteProps {
  isStandalone?: boolean;
}

export const ModernExperimentalWebsite: React.FC<ModernExperimentalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [tick, setTick] = useState(0);

  const pairs = [
    { bg: "bg-[#0A0A0A]", accent: "#FF3366", secondary: "#00FFB0" },
    { bg: "bg-[#F0EDE8]", accent: "#2D00FF", secondary: "#FF6A00" },
    { bg: "bg-[#001A33]", accent: "#00DDFF", secondary: "#FF00AA" },
  ];
  const current = pairs[tick % pairs.length];

  return (
    <div className={`relative min-h-screen w-full ${current.bg} font-sans overflow-x-clip text-left transition-colors duration-700`}>
      <ThemeNavbar slug="modern-experimental" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        <header className="p-8 sm:p-12 rounded-2xl border space-y-4 transition-all duration-700"
          style={{ background: `${current.accent}15`, borderColor: `${current.accent}40` }}>
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono uppercase tracking-widest" style={{ color: current.accent }}>
              CONTEMPORARY EXPERIMENT · UNSTABLE COMPOSITIONS
            </span>
            <button onClick={() => setTick(t => t + 1)}
              className="p-2 rounded-full transition-all" style={{ background: `${current.accent}20`, color: current.accent }}>
              <RotateCw className="w-4 h-4" />
            </button>
          </div>
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight text-white" style={{ color: tick % 2 === 0 ? 'white' : current.accent }}>
            Modern Experimental
          </h1>
          <p className="text-xs sm:text-sm max-w-xl leading-relaxed" style={{ color: `${current.secondary}CC` }}>
            Contemporary design refusing to settle — shifting color systems, mutating typographic conventions, and layouts that evolve with each interaction.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { title: "Chromatic Mutation", desc: "Color relationships redefined with each user session as systemic variables." },
            { title: "Type Anarchy", desc: "Typographic weight, size, and tracking governed by algorithmic drift." },
            { title: "Fluid Composition", desc: "Grid columns collapsing and expanding based on content energy." }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-xl border space-y-2 transition-all duration-700"
              style={{ borderColor: `${i === 0 ? current.accent : current.secondary}40`, background: `${i === 0 ? current.accent : current.secondary}10` }}>
              <h3 className="font-bold text-base" style={{ color: i === 0 ? current.accent : current.secondary }}>{item.title}</h3>
              <p className="text-xs leading-relaxed opacity-60" style={{ color: 'currentColor' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-experimental" />
    </div>
  );
};
