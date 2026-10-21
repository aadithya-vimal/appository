"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Sparkles, Compass, ShieldAlert, Activity } from "lucide-react";

export const TeslaCoilDischargeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [power, setPower] = useState(12);

  return (
    <div className="relative min-h-screen w-full bg-[#030612] text-[#EDE9FE] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#38BDF8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_25px_#38BDF8]"
        >
          ← APPOSITORY // COLORADO-TESLA-1899
        </a>
      )}

      {/* High-voltage resonant electrical spark discharge */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#38BDF8] bg-[#0A1024] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(56,189,248,0.35)] relative">
          <div className="flex justify-between items-center text-xs text-[#38BDF8] uppercase tracking-[0.3em] font-black border-b border-blue-900/60 pb-3">
            <span>NIKOLA TESLA EXPERIMENTAL STATION // 12-MILLION VOLT RESONANT COIL</span>
            <span className="text-amber-400 flex items-center gap-1">
              <Zap className="w-4 h-4" />
              PRIMARY FREQUENCY: 150 KHZ
            </span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Plasma Arcs &amp;<br /><span className="text-[#38BDF8] drop-shadow-[0_0_25px_#38BDF8]">Resonant Sparks</span>
              </h1>
              <p className="text-xs sm:text-sm text-blue-200/80 max-w-md leading-relaxed font-sans pt-2">
                Dendritic lightning bolts erupting from the brass top-load toroid, ionizing ambient air molecules into glowing violet corona streams accompanied by thunderous acoustic shockwaves.
              </p>
            </div>

            {/* Spark Gap Power Dial */}
            <div className="p-4 bg-[#101938] border-2 border-[#38BDF8] rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-blue-300 font-bold uppercase block">SECONDARY DISCHARGE</span>
              <div className="text-3xl font-black text-[#38BDF8] drop-shadow-[0_0_15px_#38BDF8]">{power} MV</div>
              <button
                onClick={() => setPower((p) => (p >= 24 ? 6 : p + 6))}
                className="px-4 py-2 bg-[#38BDF8] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                INCREASE SPARK (+6MV)
              </button>
            </div>
          </div>
        </header>

        {/* High-Voltage Physics Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "135 FT", label: "Lightning Length", sub: "Discharge Across Room" },
            { metric: "150 KHZ", label: "Resonant Frequency", sub: "Quarter-Wave LC Tuning" },
            { metric: "OZONE (O3)", label: "Air Ionization", sub: "Characteristic Pungent Scent" },
            { metric: "WIRELESS", label: "Energy Transmission", sub: "Fluorescent Tubes Light at 50ft" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0A1024] border-2 border-blue-900/60 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-blue-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Colorado Springs Apparatus */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              apparatus: "PRIMARY OSCILLATOR CIRCUIT",
              desc: "Heavy copper ribbon coils tuned with oil-submerged glass Leyden jar capacitors delivering massive instantaneous peak current.",
            },
            {
              apparatus: "SPHERICAL TOP-LOAD TOROID",
              desc: "Polished aluminum torus accumulating electrostatic charge until dielectric air breakdown triggers blinding fractal sparks.",
            },
            {
              apparatus: "EARTH RESONANCE COUPLING",
              desc: "Pounding electrical waves directly into the Colorado bedrock to test global wireless power transmission via terrestrial resonance.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0A1024] border border-blue-900/60 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.apparatus}</h3>
              <p className="text-xs text-blue-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-blue-900/60 pt-6 flex flex-wrap justify-between text-xs font-mono text-blue-400/50 uppercase tracking-widest font-bold">
          <span>THE SECRETS OF THE UNIVERSE RESIDE IN ENERGY, FREQUENCY, AND VIBRATION</span>
          <span>COLORADO SPRINGS EXPERIMENTAL DIARY 1899</span>
        </footer>
      </div>
    </div>
  );
};
