"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Orbit, 
  Sparkles, 
  Layers, 
  Zap, 
  Compass, 
  Rotate3d, 
  AlertTriangle, 
  Radio, 
  ShieldAlert, 
  Move3d, 
  Flame, 
  RefreshCw,
  Eye,
  Sliders
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SpatialChaosProps {
  isStandalone?: boolean;
}

export const SpatialChaosHyperdimensionalGlitchWebsite: React.FC<SpatialChaosProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [chaosEntropy, setChaosEntropy] = useState<number>(64);
  const [activeDimension, setActiveDimension] = useState<"3D" | "4D" | "5D">("4D");
  const [tesseractRotation, setTesseractRotation] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTesseractRotation((r) => (r + 3) % 360);
    }, 60);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen bg-[#07000e] text-[#e0b0ff] font-mono selection:bg-fuchsia-500 selection:text-black relative overflow-x-clip ${isStandalone ? "" : "p-2"}`}>
      <ThemeNavbar slug="spatial-chaos" isStandalone={isStandalone} />
      <div id="hero">
      <header className="border-b border-fuchsia-800/60 bg-[#120224]/90 backdrop-blur px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-fuchsia-400 animate-ping" />
            <h1 className="text-sm font-black tracking-widest text-fuchsia-100 uppercase">
              HYPERDIMENSIONAL REALITY TEAR // SPATIAL CHAOS LAB
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div>CHAOS ENTROPY: <strong className="text-fuchsia-300">{chaosEntropy}%</strong></div>
            <div>DIMENSION: <strong className="text-fuchsia-300">{activeDimension}</strong></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-block px-3 py-1 bg-fuchsia-950 border border-fuchsia-700/60 text-xs uppercase text-fuchsia-300">
              TOPOLOGICAL WARP VORTEX // SECTOR 11
            </div>

            <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight leading-tight">
              NON-EUCLIDEAN SPATIAL COLLAPSE.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-300 to-cyan-400">
                4D TESSERACT HYPER-ROTATION.
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-fuchsia-200/80 leading-relaxed max-w-xl">
              When Cartesian coordinates decompose, geometry folds across the fourth spatial axis (W). Gravity loses direction, and spatial coherence disintegrates.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {(["3D", "4D", "5D"] as const).map((dim) => (
                <button
                  key={dim}
                  onClick={() => setActiveDimension(dim)}
                  className={`px-3 py-1 rounded border text-xs font-bold transition-all ${
                    activeDimension === dim
                      ? "bg-fuchsia-600 text-black border-fuchsia-400 shadow-[0_0_15px_#d946ef]"
                      : "bg-fuchsia-950/60 text-fuchsia-300 border-fuchsia-800"
                  }`}
                >
                  {dim} MANIFOLD
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0e021a] border-2 border-fuchsia-700/80 rounded-xl p-6 relative overflow-hidden shadow-[0_0_40px_rgba(217,70,239,0.2)]">
            <div className="relative aspect-square w-full flex items-center justify-center">
              <div 
                className="w-40 h-40 border-2 border-fuchsia-500/80 rounded relative flex items-center justify-center transition-transform"
                style={{
                  transform: `rotate(${tesseractRotation}deg) skewX(${chaosEntropy * 0.2}deg)`,
                }}
              >
                <div className="absolute inset-0 border border-purple-500/40 rotate-45" />
                <div 
                  className="w-20 h-20 border-2 border-cyan-400 bg-fuchsia-900/30 rounded flex items-center justify-center"
                  style={{
                    transform: `rotate(${-tesseractRotation * 1.5}deg)`,
                  }}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-fuchsia-500 to-cyan-300 animate-ping opacity-80" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-fuchsia-800/80 bg-[#120224] rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-white uppercase">Hyper-Space Entropy Modulator:</span>
            <span className="font-bold text-fuchsia-300">{chaosEntropy}%</span>
          </div>
          <input 
            type="range"
            min="0"
            max="100"
            value={chaosEntropy}
            onChange={(e) => setChaosEntropy(parseInt(e.target.value))}
            className="w-full accent-fuchsia-400 bg-fuchsia-950"
          />
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="spatial-chaos" />
    </div>
  );
};

export default SpatialChaosHyperdimensionalGlitchWebsite;
