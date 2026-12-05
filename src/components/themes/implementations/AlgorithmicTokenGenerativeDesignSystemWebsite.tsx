"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Sliders, RefreshCw, Layers, Code2, Palette, Check, ShieldCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AlgorithmicTokenGenerativeDesignSystemWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [primaryHue, setPrimaryHue] = useState(260);
  const [baseRadius, setBaseRadius] = useState(16);
  const [contrastRatio, setContrastRatio] = useState(7.5);

  return (
    <div className={`relative min-h-screen bg-[#0C0B12] text-[#E7E4F2] font-sans selection:bg-[#7C3AED] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="generative-design-system" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-[#2E2744] bg-[#141220] px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#7C3AED] to-[#EC4899] flex items-center justify-center text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]">
            <Palette className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white uppercase tracking-wider">GENERATIVE_DESIGN_SYSTEM &bull; TOKEN_ENGINE</h1>
            <p className="text-xs text-purple-300">Algorithmic Math &bull; APCA / WCAG 3.0 &bull; Continuous Variable Tokens</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-3 py-1 rounded-full">
          <ShieldCheck className="w-4 h-4" /> WCAG AAA Certified: {contrastRatio}:1
        </div>
      </header>

      {/* Main Studio Canvas */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Token Generators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#141220] border border-[#2E2744] rounded-2xl p-6 shadow-xl">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Algorithmic Hue Angle</span>
              <span className="text-purple-400 font-bold">{primaryHue}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={primaryHue}
              onChange={(e) => setPrimaryHue(Number(e.target.value))}
              className="w-full accent-[#7C3AED]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Geometric Border Radius</span>
              <span className="text-purple-400 font-bold">{baseRadius}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={baseRadius}
              onChange={(e) => setBaseRadius(Number(e.target.value))}
              className="w-full accent-[#7C3AED]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">Target Luminance Contrast</span>
              <span className="text-purple-400 font-bold">{contrastRatio}:1</span>
            </div>
            <input
              type="range"
              min="4.5"
              max="15.0"
              step="0.5"
              value={contrastRatio}
              onChange={(e) => setContrastRatio(Number(e.target.value))}
              className="w-full accent-[#7C3AED]"
            />
          </div>
        </div>

        {/* Live Token Synthesis Render */}
        <div
          className="p-8 border-2 border-purple-500/40 shadow-2xl transition-all space-y-6"
          style={{
            borderRadius: `${baseRadius}px`,
            backgroundColor: `hsl(${primaryHue}, 40%, 10%)`
          }}
        >
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono text-purple-300 uppercase tracking-wider">
              Harmonic Token Graph Output
            </span>
            <button
              className="px-4 py-2 text-xs font-bold text-white transition-all shadow-lg"
              style={{
                borderRadius: `${baseRadius / 2}px`,
                backgroundColor: `hsl(${primaryHue}, 70%, 55%)`
              }}
            >
              Export JSON DTCG Tokens
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[100, 300, 500, 700].map(shade => (
              <div
                key={shade}
                className="p-4 border border-white/10 text-xs font-mono space-y-1"
                style={{
                  borderRadius: `${baseRadius / 3}px`,
                  backgroundColor: `hsl(${primaryHue}, 60%, ${100 - (shade / 10)}%)`,
                  color: shade > 400 ? '#FFFFFF' : '#000000'
                }}
              >
                <div className="font-bold">--color-brand-{shade}</div>
                <div className="text-[10px] opacity-80">hsl({primaryHue}, 60%, {100 - (shade / 10)}%)</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="generative-design-system" footerNote={"© 2026 Algorithmic Generative Design Systems · Design Tokens Community Group (DTCG) Compliant · Theme 716 / 716"} />
    </div>
  );
};

export default AlgorithmicTokenGenerativeDesignSystemWebsite;
