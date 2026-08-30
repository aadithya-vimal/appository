"use client";

import React, { useState } from "react";
import { Compass, Gauge, Wrench, Settings, Cog, Ruler, AlertCircle, ArrowUpRight } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface IndustrialBlueprintThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const IndustrialBlueprintThemeWebsite: React.FC<IndustrialBlueprintThemeWebsiteProps> = ({
  themeName = "Industrial Blueprint",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [pressurePsi, setPressurePsi] = useState(480);
  const [activeSpec, setActiveSpec] = useState("TOLERANCE");

  return (
    <div className="relative min-h-screen w-full bg-[#00243D] text-[#E0F2FE] font-mono selection:bg-[#00A3FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {/* Blueprint Millimeter Grid Simulation Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#003559_1px,transparent_1px),linear-gradient(to_bottom,#003559_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-70" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#005086_1px,transparent_1px),linear-gradient(to_bottom,#005086_1px,transparent_1px)] bg-[size:120px_120px] pointer-events-none opacity-80" />

      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#001829] border border-[#00A3FF] hover:bg-[#00A3FF] hover:text-black text-[#00A3FF] text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(0,163,255,0.3)]"
        >
          ← APPOSITORY // SCHEMATICS
        </a>
      )}

      {/* Main Engineering Blueprint Frame */}
      <div className="max-w-6xl mx-auto space-y-8 relative z-10 border-2 border-[#00A3FF] p-6 sm:p-10 bg-[#001D33]/90 shadow-[0_0_40px_rgba(0,163,255,0.15)]">
        {/* Title Block (Engineering Blueprint Standard) */}
        <header className="border-b-2 border-[#00A3FF] pb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-[#00A3FF] bg-[#002B49] flex items-center justify-center text-[#00A3FF]">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-[#38BDF8] tracking-widest uppercase block">
                SCHEMATIC SPECIFICATION // REV-C
              </span>
              <h1 className="text-xl sm:text-2xl font-black tracking-wider uppercase text-white">
                {themeName} // BLUEPRINT
              </h1>
            </div>
          </div>

          <div className="border border-[#00A3FF] p-2 text-right text-[11px] bg-[#001829]">
            <div>SCALE: 1:1 METRIC</div>
            <div className="text-[#38BDF8]">CAD REF: DWG-8842-A</div>
          </div>
        </header>

        {/* Hero Schematic Specifications */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} border-b-2 border-[#00A3FF] pb-8`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4`}>
            <div className="inline-block px-3 py-1 bg-[#00A3FF]/20 border border-[#00A3FF] text-xs text-[#38BDF8] uppercase font-bold">
              DIMENSIONAL RIGOR • EXPOSED TOLERANCES
            </div>

            <h2 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-5xl"} font-black uppercase text-white tracking-tight leading-tight`}>
              Precision Mechanical Architecture.
            </h2>

            <p className="text-xs sm:text-sm text-[#BAE6FD] leading-relaxed max-w-xl">
              Millimeter drafting coordinate grids, architectural callout annotations, high-tensile technical typography, and exposed operational tolerances replace decorative illusions with functional mastery.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-[#00A3FF] hover:bg-white text-black font-black text-xs uppercase tracking-widest shadow transition-colors flex items-center gap-2">
                <span>EXPORT STEP CAD</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button className="px-6 py-3 bg-[#001829] border border-[#00A3FF] text-[#00A3FF] hover:bg-[#002B49] text-xs font-bold uppercase tracking-widest transition-colors">
                CALIBRATE GAUGE
              </button>
            </div>
          </div>

          {/* Right Gauge Simulator */}
          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-6 bg-[#001829] border border-[#00A3FF] space-y-4 flex flex-col justify-between`}>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-[#38BDF8] border-b border-[#003559] pb-2">
                <span>HYDRAULIC PRESSURE</span>
                <Gauge className="w-4 h-4 text-[#00A3FF]" />
              </div>
              <div className="text-3xl font-black text-white">{pressurePsi} PSI</div>
              <div className="text-xs text-[#38BDF8]">RATED TO: 800 PSI MAX</div>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>TOLERANCE:</span>
                <span className="text-[#00A3FF]">±0.005 MM</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>STEEL ALLOY:</span>
                <span className="text-[#00A3FF]">AISI 4140</span>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Callout Specifications Grid */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-4 bg-[#001829] border border-[#00A3FF] space-y-2">
            <span className="text-[10px] text-[#38BDF8] font-bold uppercase">PARAM 01</span>
            <h4 className="font-bold text-white text-sm">Orthographic Drafting</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Strict 90-degree projection planes eliminate spatial distortion for reliable manufacturing.
            </p>
          </div>

          <div className="p-4 bg-[#001829] border border-[#00A3FF] space-y-2">
            <span className="text-[10px] text-[#38BDF8] font-bold uppercase">PARAM 02</span>
            <h4 className="font-bold text-white text-sm">Cyan Coordinate Matrix</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Mathematical background grids ensure absolute alignment across all structural components.
            </p>
          </div>

          <div className="p-4 bg-[#001829] border border-[#00A3FF] space-y-2">
            <span className="text-[10px] text-[#38BDF8] font-bold uppercase">PARAM 03</span>
            <h4 className="font-bold text-white text-sm">Industrial High-Contrast</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Engineered for extreme visibility in workshop, factory floor, and cockpit environments.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
