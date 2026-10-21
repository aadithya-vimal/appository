"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Sparkles, Compass, ShieldAlert, Target } from "lucide-react";

export const LaserOpticsLabWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [wavelength, setWavelength] = useState(532);

  return (
    <div className="relative min-h-screen w-full bg-[#030708] text-[#E0F2FE] font-mono selection:bg-[#10B981] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#10B981] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#10B981]"
        >
          ← APPOSITORY // 532NM-OPTICAL-BENCH
        </a>
      )}

      {/* Optical breadboard grid & coherent green laser beam */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#10B981] bg-[#06100E] p-8 sm:p-14 space-y-6 shadow-[0_0_40px_rgba(16,185,129,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#10B981] uppercase tracking-[0.3em] font-black border-b border-emerald-950 pb-3">
            <span>PHOTONICS LABORATORY // ND:YAG CONTINUOUS WAVE COHERENT EMISSION</span>
            <span className="text-white flex items-center gap-1">
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
              CLASS 4 LASER // EYE PROTECTION REQUIRED
            </span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Coherent Beam &amp;<br /><span className="text-[#10B981] drop-shadow-[0_0_20px_#10B981]">532nm Emerald</span>
              </h1>
              <p className="text-xs sm:text-sm text-emerald-300/70 max-w-md leading-relaxed font-sans pt-2">
                Monochromatic electromagnetic radiation locked in strict phase alignment, bouncing off dielectric turning mirrors across a tapped M6 pneumatic vibration-isolation optical table.
              </p>
            </div>

            {/* Interactive Wavelength Selector */}
            <div className="p-4 bg-[#0A1815] border border-emerald-800 rounded-xl text-center space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase block">COHERENT WAVELENGTH</span>
              <div className="text-3xl font-black text-[#10B981] drop-shadow-[0_0_10px_#10B981]">{wavelength} NM</div>
              <div className="flex gap-2 justify-center">
                {[
                  { nm: 532, label: "532nm Green" },
                  { nm: 633, label: "633nm HeNe" },
                  { nm: 405, label: "405nm Violet" },
                ].map((w) => (
                  <button
                    key={w.nm}
                    onClick={() => setWavelength(w.nm)}
                    className={`px-2.5 py-1 text-[10px] font-black uppercase rounded ${
                      wavelength === w.nm ? "bg-[#10B981] text-black" : "bg-[#142621] text-emerald-400"
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Optical Bench Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "TEM00", label: "Spatial Mode", sub: "Gaussian Intensity Beam" },
            { metric: "< 0.5 MRAD", label: "Beam Divergence", sub: "Parallel Coherent Propagation" },
            { metric: "99.999%", label: "Dielectric Mirrors", sub: "Zero Scatter Laser Line" },
            { metric: "5.0 WATTS", label: "Continuous Power", sub: "Solid-State Diode Pump" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#06100E] border border-emerald-900/60 space-y-1 shadow-inner">
              <span className="text-[10px] text-[#10B981] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-emerald-400/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Laser Lab Modules */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              module: "INTERFEROMETRIC BEAM SPLITTER",
              desc: "Dividing a single laser pulse into reference and measurement arms to detect sub-nanometer gravitational wave vibrations.",
            },
            {
              module: "FARADAY OPTICAL ISOLATOR",
              desc: "Magnetic magneto-optic crystal preventing back-reflections from entering the laser resonator cavity and destabilizing modes.",
            },
            {
              module: "PNEUMATIC OPTICAL ISOLATION",
              desc: "Heavy honeycomb stainless breadboard floating on nitrogen air springs to isolate against passing street traffic vibrations.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#06100E] border border-emerald-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.module}</h3>
              <p className="text-xs text-emerald-300/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-500/60 uppercase tracking-widest font-bold">
          <span>COHERENT EMISSION STANDARDS ANSI Z136.1 // LASER SAFETY LEVEL 4</span>
          <span>STIMULATED EMISSION OF RADIATION ESTABLISHED 1960</span>
        </footer>
      </div>
    </div>
  );
};
