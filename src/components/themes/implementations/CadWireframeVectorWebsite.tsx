"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Sparkles, Compass, Sliders, RefreshCw } from "lucide-react";

export const CadWireframeVectorWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [rotationAngle, setRotationAngle] = useState(45);

  return (
    <div className="relative min-h-screen w-full bg-[#020603] text-[#DCFCE7] font-mono selection:bg-[#22C55E] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#22C55E] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#22C55E]"
        >
          ← APPOSITORY // EVANS-SUTHERLAND-VECTOR
        </a>
      )}

      {/* P31 phosphor green vector wireframe terminal */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#22C55E] bg-[#061208] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(34,197,94,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#22C55E] uppercase tracking-[0.3em] font-black border-b border-emerald-950 pb-3">
            <span>EVANS &amp; SUTHERLAND PICTURE SYSTEM // P31 PHOSPHOR VECTOR DISPLAY</span>
            <span className="text-white">ROTATION ANGLE: {rotationAngle}° Y-AXIS</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                P31 Phosphor &amp;<br /><span className="text-[#22C55E] drop-shadow-[0_0_20px_#22C55E]">3D Wireframe</span>
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/80 max-w-md leading-relaxed font-sans pt-2">
                Drawing razor-sharp electron vector strokes directly from 16-bit digital-to-analog deflection converters, rendering real-time rotating 3D wireframe aerospace fuselages.
              </p>
            </div>

            {/* Rotation Controller */}
            <div className="p-4 bg-[#0A1F0E] border border-emerald-800 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase block">3D MATRIX ROTATE</span>
              <div className="text-3xl font-black text-[#22C55E]">{rotationAngle}°</div>
              <button
                onClick={() => setRotationAngle((a) => (a + 45) % 360)}
                className="px-4 py-2 bg-[#22C55E] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                ROTATE (+45°)
              </button>
            </div>
          </div>
        </header>

        {/* Vector Display Hardware Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "DIRECT DAC", label: "Vector Generator", sub: "Random-Scan Stroke Tube" },
            { metric: "P31 GREEN", label: "Phosphor Compound", sub: "525nm Medium Persistence" },
            { metric: "10,000 VECTORS", label: "Refresh Capacity", sub: "Flicker-Free @ 60 Hz" },
            { metric: "4×4 MATRIX", label: "Hardware Pipeline", sub: "Clipping & Perspective Divide" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#061208] border border-emerald-900/60 space-y-1">
              <span className="text-[10px] text-[#22C55E] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-emerald-400/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Vector CAD Applications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              application: "LOCKHEED CADAM SYSTEM",
              desc: "Drafting aircraft wing rib spars and hydraulic line routings directly on vector screens with light pens.",
            },
            {
              application: "HIDDEN-LINE ELIMINATION",
              desc: "Appel and Roberts algorithmic depth sorting culling back-facing polygons to reveal clean legible wireframes.",
            },
            {
              application: "LUNAR LANDER SIMULATOR",
              desc: "Real-time vector line generation rendering crater surfaces for Apollo astronaut flight training missions.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#061208] border border-emerald-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.application}</h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-500/50 uppercase tracking-widest font-bold">
          <span>SALT LAKE CITY UTAH COMPUTER SCIENCE DEPARTMENT ARCHIVE 1974</span>
          <span>THE BIRTH OF REAL-TIME 3D INTERACTIVE COMPUTER GRAPHICS</span>
        </footer>
      </div>
    </div>
  );
};
