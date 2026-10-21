"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tv, Sparkles, Compass, Sliders, Zap } from "lucide-react";

export const CathodeRayTubeDistortionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [warpLevel, setWarpLevel] = useState(8);

  return (
    <div className="relative min-h-screen w-full bg-[#04060E] text-[#EDE9FE] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#38BDF8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#38BDF8]"
        >
          ← APPOSITORY // SONY-TRINITRON-CRT
        </a>
      )}

      {/* Curved CRT barrel warp glass container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#38BDF8] rounded-[36px] bg-[#0A1020] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(56,189,248,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#38BDF8] uppercase tracking-[0.3em] font-black border-b border-blue-950 pb-3">
            <span>SONY TRINITRON APERTURE GRILLE // 15.734 KHZ FLYBACK DEFLECTION YOKE</span>
            <span className="text-red-400">BARREL DISTORTION: {warpLevel}%</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Barrel Warp &amp;<br /><span className="text-[#38BDF8]">Magnetic Yoke</span>
              </h1>
              <p className="text-xs sm:text-sm text-blue-200/80 max-w-md leading-relaxed font-sans pt-2">
                Electron guns firing through 25,000-volt acceleration anodes, deflected across curved glass screens by electromagnetic coils that bend geometry into characteristic spherical barrel warps.
              </p>
            </div>

            {/* Magnetic Warp Slider */}
            <div className="p-4 bg-[#101934] border border-[#38BDF8] rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-blue-300 font-bold uppercase block">MAGNETIC YOKE FLUX</span>
              <div className="text-3xl font-black text-white">{warpLevel}% WARP</div>
              <button
                onClick={() => setWarpLevel((w) => (w >= 16 ? 4 : w + 4))}
                className="px-4 py-2 bg-[#38BDF8] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                ADJUST DEFLECTION
              </button>
            </div>
          </div>
        </header>

        {/* CRT Deflection Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "25,000 V", label: "Anode High Voltage", sub: "Flyback Transformer" },
            { metric: "15,734 HZ", label: "Horizontal Scan", sub: "525 NTSC Raster Lines" },
            { metric: "PINCUSHION", label: "Geometry Error", sub: "Corner Tangent Stretch" },
            { metric: "APERTURE", label: "Vertical Slit Mask", sub: "Trinitron Tension Wires" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0A1020] border-2 border-blue-900/60 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-blue-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* CRT Distortion Artifacts */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              artifact: "BARREL & PINCUSHION WARP",
              desc: "Non-linear magnetic flux density causing straight lines to bow outward along the center and flare at corners of the glass envelope.",
            },
            {
              artifact: "PHOSPHOR PERSISTENCE BLEED",
              desc: "P22 red, green, and blue phosphors glowing for milliseconds after the electron beam passes, leaving ethereal ghost trails.",
            },
            {
              artifact: "MAGNETIC DEGAUSSING SHOCK",
              desc: "High-current thermal thermistor coils sweeping decaying alternating magnetic fields to eliminate earth magnetism color purity stains.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0A1020] border border-blue-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.artifact}</h3>
              <p className="text-xs text-blue-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-blue-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-blue-400/50 uppercase tracking-widest font-bold">
          <span>ELECTRON BEAM DEFLECTION GEOMETRY SPECIFICATION (EIA RS-170A)</span>
          <span>CURVED GLASS APERTURE GRILLE SHUTDOWN SEQUENCE COMPLETE</span>
        </footer>
      </div>
    </div>
  );
};
