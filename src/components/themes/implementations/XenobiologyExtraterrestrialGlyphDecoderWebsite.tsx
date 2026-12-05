"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Radio, 
  Orbit, 
  Sparkles, 
  Layers, 
  Activity, 
  Compass, 
  Eye, 
  Sliders, 
  Zap, 
  RotateCw,
  Globe2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AlienGlyph {
  id: string;
  sourcePlanet: string;
  chemicalCarrier: string;
  semanticMeaning: string;
  temporalTopology: string;
  confidence: number;
}

interface AlienProps {
  isStandalone?: boolean;
}

export const XenobiologyExtraterrestrialGlyphDecoderWebsite: React.FC<AlienProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedGlyphId, setSelectedGlyphId] = useState<string>("XENO-01");
  const [resonanceFrequency, setResonanceFrequency] = useState<number>(1420.4); // Hydrogen line MHz
  const [temporalDilation, setTemporalDilation] = useState<number>(4.2);

  const glyphs: AlienGlyph[] = [
    {
      id: "XENO-01",
      sourcePlanet: "TRAPPIST-1e (Sub-surface Ocean)",
      chemicalCarrier: "Liquid Methane Solvent Matrix",
      semanticMeaning: "[SIMULTANEOUS PAST-FUTURE HARVEST // CYCLICAL EQUILIBRIUM]",
      temporalTopology: "Non-Linear Toroidal Topology",
      confidence: 94.6
    },
    {
      id: "XENO-02",
      sourcePlanet: "Proxima Centauri b",
      chemicalCarrier: "Supercritical CO2 Acoustic Waves",
      semanticMeaning: "[STELLAR FLARE SHIELD CONVERGENCE // BEACON OF RETURN]",
      temporalTopology: "Hyper-dimensional Hexagonal Orthography",
      confidence: 88.2
    },
    {
      id: "XENO-03",
      sourcePlanet: "Kepler-186f High Orbit",
      chemicalCarrier: "Magnetohydrodynamic Plasma Strands",
      semanticMeaning: "[SYNTACTIC SYMBIOSIS WITH SILICON LIFEFORMS]",
      temporalTopology: "Fractal Branching Semiotics",
      confidence: 99.1
    }
  ];

  const currentGlyph = glyphs.find((g) => g.id === selectedGlyphId) || glyphs[0];

  return (
    <div className={`min-h-screen bg-[#030a08] text-[#7bf5ba] font-mono selection:bg-emerald-400 selection:text-black relative overflow-x-clip ${isStandalone ? "" : "p-2"}`}>
      <ThemeNavbar slug="alien" isStandalone={isStandalone} />
      <div id="hero">
      {/* Background bioluminescent matrix */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(52, 211, 153, 0.4) 1px, transparent 0),
            linear-gradient(to right, rgba(16, 185, 129, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 185, 129, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px"
        }}
      />

      {/* Top Xenobiology Header */}
      <header className="border-b border-emerald-900/60 bg-[#061410]/90 backdrop-blur px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-black flex items-center justify-center font-bold shadow-[0_0_20px_#10b981]">
              <Radio className="w-4 h-4 text-black" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black tracking-widest uppercase text-emerald-100">
                XENOBIOLOGY // EXTRATERRESTRIAL GLYPH DECODER
              </h1>
              <p className="text-[11px] text-emerald-400/70">
                SETI INTERSTELLAR SEMIOTICS &bull; 1.420 GHZ HYDROGEN LINE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div>HYDROGEN LINE: <strong className="text-emerald-200">{resonanceFrequency.toFixed(1)} MHz</strong></div>
            <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300 font-bold">
              NON-HUMAN SIGNAL LOCK
            </span>
          </div>
        </div>
      </header>

      {/* Main Glyph Decoding Chamber */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Logogram Canvas Simulation */}
          <div className="lg:col-span-8 bg-[#071712] border border-emerald-800/70 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center text-xs border-b border-emerald-900/80 pb-3">
              <span className="text-emerald-300 font-bold">{currentGlyph.id} // {currentGlyph.sourcePlanet}</span>
              <span className="text-emerald-400">CONFIDENCE: {currentGlyph.confidence}%</span>
            </div>

            {/* Circular Heptapod-style Logogram Visual */}
            <div className="relative aspect-[16/10] w-full bg-[#020705] border border-emerald-950 rounded-xl flex items-center justify-center overflow-hidden">
              <div 
                className="w-56 h-56 rounded-full border-4 border-dashed border-emerald-400/80 relative flex items-center justify-center shadow-[0_0_50px_rgba(52,211,153,0.3)] animate-spin"
                style={{ animationDuration: "25s" }}
              >
                <div className="w-36 h-36 rounded-full border-2 border-emerald-300/60 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-200 flex items-center justify-center">
                    <div className="w-3 h-3 bg-emerald-300 rounded-full animate-ping" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-3 left-3 bg-black/80 px-3 py-1 rounded text-[11px] text-emerald-300 border border-emerald-900">
                TOPOLOGY: {currentGlyph.temporalTopology}
              </div>
            </div>

            <div className="p-4 bg-[#040d0a] border border-emerald-900 rounded-xl space-y-1 text-xs">
              <span className="text-emerald-400 font-bold uppercase block">SEMANTIC RECONSTRUCTION:</span>
              <p className="text-emerald-100 text-sm font-bold leading-relaxed">{currentGlyph.semanticMeaning}</p>
            </div>
          </div>

          {/* Right Xenobiological Parameters */}
          <aside className="lg:col-span-4 bg-[#071712] border border-emerald-800/70 rounded-2xl p-5 space-y-4 text-xs">
            <h3 className="font-bold uppercase text-emerald-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-400" />
              Harmonic Resonance Calibration
            </h3>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-emerald-400/80">Radio Carrier Frequency:</span>
                <span className="text-emerald-200 font-bold">{resonanceFrequency.toFixed(1)} MHz</span>
              </div>
              <input 
                type="range"
                min="1000"
                max="2000"
                step="5"
                value={resonanceFrequency}
                onChange={(e) => setResonanceFrequency(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 bg-emerald-950"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-emerald-400/80">Temporal Dilation Factor:</span>
                <span className="text-emerald-200 font-bold">{temporalDilation.toFixed(1)}&times;</span>
              </div>
              <input 
                type="range"
                min="1.0"
                max="10.0"
                step="0.2"
                value={temporalDilation}
                onChange={(e) => setTemporalDilation(parseFloat(e.target.value))}
                className="w-full accent-emerald-400 bg-emerald-950"
              />
            </div>

            <div className="border-t border-emerald-900 pt-3 space-y-1">
              <span className="text-emerald-500 text-[10px] block uppercase">EXOBIOLOGY DOSSIER:</span>
              <div className="p-3 bg-[#030a07] border border-emerald-950 rounded text-[11px] space-y-1">
                <div>SOLVENT: {currentGlyph.chemicalCarrier}</div>
                <div>PLANET: {currentGlyph.sourcePlanet}</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Glyph Selector Tabs */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase text-emerald-400">
            DETECTED INTERSTELLAR LOGOGRAMS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {glyphs.map((g) => (
              <button
                key={g.id}
                onClick={() => setSelectedGlyphId(g.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  g.id === selectedGlyphId
                    ? "border-emerald-400 bg-[#0c241d] shadow-lg"
                    : "border-emerald-900/60 bg-[#061410] hover:border-emerald-700"
                }`}
              >
                <div className="flex justify-between text-xs text-emerald-500 mb-1">
                  <span className="text-emerald-300 font-bold">{g.id}</span>
                  <span>{g.confidence}% MATCH</span>
                </div>
                <h4 className="font-bold text-xs text-white uppercase mb-1 truncate">{g.sourcePlanet}</h4>
                <p className="text-[11px] text-emerald-400/80 truncate">{g.semanticMeaning}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="alien" />
    </div>
  );
};

export default XenobiologyExtraterrestrialGlyphDecoderWebsite;
