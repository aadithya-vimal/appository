"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Layers, 
  Sparkles, 
  Compass, 
  Maximize2, 
  Sliders, 
  ChevronRight,
  Eye
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface OverlappingProps {
  isStandalone?: boolean;
}

export const LayeredStrataOverlappingInterfaceWebsite: React.FC<OverlappingProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeLayer, setActiveLayer] = useState(1);

  return (
    <div className={`relative min-h-screen bg-[#07090e] text-slate-100 font-sans antialiased selection:bg-purple-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="overlapping" isStandalone={isStandalone} />
      <div id="hero">
      {/* Layered Masthead */}
      <header className="border-b border-white/10 bg-black/80 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center font-bold text-white">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              STRATA // TRANSLUCENT LAYERED RUNTIME
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">PARALLAX Z-INDEX MULTI-TIER COMPOSITING</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs text-purple-400">
          <Eye className="w-3.5 h-3.5" />
          <span>Z-DEPTH: 4 LAYERS</span>
        </div>
      </header>

      {/* Main Overlapping Cards Container */}
      <main className="max-w-6xl mx-auto p-6 sm:p-12 space-y-12">
        <section className="relative min-h-[480px] flex items-center justify-center">
          {/* Layer 0 (Backdrop Base) */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-900/40 to-black rounded-3xl border border-white/10 p-8 flex items-start justify-end">
            <span className="font-mono text-xs text-slate-500">LAYER 00 // GLOBAL BACKGROUND CANVAS</span>
          </div>

          {/* Layer 1 (Translucent Glass Plate) */}
          <div 
            onClick={() => setActiveLayer(1)}
            className={`absolute max-w-xl p-8 rounded-2xl border backdrop-blur-xl transition-all duration-300 cursor-pointer shadow-2xl ${
              activeLayer === 1
                ? "bg-white/[0.08] border-purple-500 z-30 scale-105 shadow-purple-500/20 -translate-x-6 -translate-y-4"
                : "bg-white/[0.03] border-white/10 z-10 hover:border-white/20"
            }`}
          >
            <span className="text-xs font-mono text-purple-400 uppercase font-bold">PLATE 01 // SYNTACTIC CORE</span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Multi-Tier Visual Stratification
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed font-light">
              By overlapping semi-opaque frosted panels with varying refractive indices, complex information graphs maintain continuous contextual coherence without viewport context switching.
            </p>
          </div>

          {/* Layer 2 (Offset Foreground Badge) */}
          <div 
            onClick={() => setActiveLayer(2)}
            className={`absolute max-w-md p-6 rounded-2xl border backdrop-blur-2xl transition-all duration-300 cursor-pointer shadow-2xl ${
              activeLayer === 2
                ? "bg-slate-900/90 border-cyan-400 z-30 scale-105 shadow-cyan-500/20 translate-x-12 translate-y-16"
                : "bg-black/60 border-white/10 z-20 translate-x-16 translate-y-20 hover:border-cyan-500/50"
            }`}
          >
            <span className="text-xs font-mono text-cyan-400 uppercase font-bold">PLATE 02 // REALTIME HUD</span>
            <div className="text-lg font-bold text-white mt-1">Spatial Coordinate Bus</div>
            <div className="text-xs font-mono text-slate-400 mt-2">
              POS: [Z: +240px, ALPHA: 0.85] • RENDERER: WebGL2 Compositor
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="overlapping" footerNote={"© 2026 STRATA OVERLAPPING INTERFACE ENGINE // DEPTH BUFFER OPTICAL STACK"} />
    </div>
  );
};
