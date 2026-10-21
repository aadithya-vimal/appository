"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass, Sliders, Eye, Target } from "lucide-react";

export const PrismaticAberrationLensWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [fringeOffset, setFringeOffset] = useState(4);

  return (
    <div className="relative min-h-screen w-full bg-[#03060E] text-[#F1F5F9] font-mono selection:bg-[#EF4444] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-gradient-to-r from-[#EF4444] via-[#22C55E] to-[#3B82F6] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(239,68,68,0.6)]"
        >
          ← APPOSITORY // CAUCHY-DISPERSION
        </a>
      )}

      {/* Chromatic aberration optical prism container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 bg-[#0A101E] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-slate-800 pb-3">
            <span className="text-[#38BDF8]">OPTICAL DISPERSION LAB // CAUCHY EQUATION n(λ) = A + B/λ²</span>
            <span className="text-[#EF4444]">FRINGE SHIFT: ±{fringeOffset}PX RADIAL</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Prismatic Split &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF4444] via-[#22C55E] to-[#3B82F6] drop-shadow-[0_0_25px_rgba(56,189,248,0.5)]">Color Fringes</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed font-sans pt-2">
                Different wavelengths of light bending at slightly different refractive angles through glass lenses, causing high-contrast silhouette edges to split into vivid cyan and magenta chromatic fringes.
              </p>
            </div>

            {/* Fringe Offset Control */}
            <div className="p-4 bg-[#10182C] border border-slate-700 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase block">RADIAL RGB SHIFT</span>
              <div className="text-3xl font-black text-white">{fringeOffset} PX</div>
              <button
                onClick={() => setFringeOffset((f) => (f >= 8 ? 2 : f + 2))}
                className="px-4 py-2 bg-gradient-to-r from-[#EF4444] to-[#3B82F6] text-white font-black text-xs uppercase rounded hover:bg-white hover:text-black transition-colors"
              >
                INCREASE SPLIT (+2PX)
              </button>
            </div>
          </div>
        </header>

        {/* Optical Glass Dispersion Spectrum */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { band: "RED (656 NM)", color: "text-[#EF4444] border-red-900/60 bg-red-950/20", n: "n = 1.514", desc: "Longest wavelength; bends least through prism" },
            { band: "GREEN (589 NM)", color: "text-[#22C55E] border-green-900/60 bg-green-950/20", n: "n = 1.517", desc: "Fraunhofer d-line center reference index" },
            { band: "BLUE (486 NM)", color: "text-[#3B82F6] border-blue-900/60 bg-blue-950/20", n: "n = 1.522", desc: "Shortest wavelength; bends most sharply" },
            { band: "ABBE (Vd = 64.2)", color: "text-white border-white/40 bg-white/10", n: "Crown Glass", desc: "Low chromatic dispersion optical element" },
          ].map((item, i) => (
            <div key={i} className={`p-5 rounded-xl border space-y-1 ${item.color}`}>
              <div className="text-xs font-black uppercase">{item.band}</div>
              <div className="text-sm font-black">{item.n}</div>
              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Types of Optical Aberration */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              aberration: "LATERAL CHROMATIC ABERRATION",
              desc: "Color fringing occurring toward the outer perimeter of camera frames where different wavelengths focus at different image heights.",
            },
            {
              aberration: "LONGITUDINAL ABERRATION",
              desc: "Spherical color bleeding in out-of-focus background bokeh, producing purple fringing in front of focus and green behind it.",
            },
            {
              aberration: "ACHROMATIC DOUBLET CORRECTION",
              desc: "Cementing crown glass and flint glass lenses together with opposing dispersion coefficients to cancel out unwanted color fringing.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0A101E] border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.aberration}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>ZEISS APOSHROMATIC LENS OPTICAL BENCHMARK SPECIFICATION</span>
          <span>WHITE LIGHT CARRIES THE ENTIRE VISIBLE SPECTRUM</span>
        </footer>
      </div>
    </div>
  );
};
