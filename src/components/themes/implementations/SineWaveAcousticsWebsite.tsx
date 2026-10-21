"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Sparkles, Compass, Volume2, Sliders } from "lucide-react";

export const SineWaveAcousticsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [freq, setFreq] = useState(440);

  return (
    <div className="relative min-h-screen w-full bg-[#02050A] text-[#DCFCE7] font-mono selection:bg-[#22C55E] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#22C55E] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#22C55E]"
        >
          ← APPOSITORY // SINE-OSCILLOSCOPE
        </a>
      )}

      {/* Cathode-ray oscilloscope graticule container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#22C55E] bg-[#06120B] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(34,197,94,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#22C55E] uppercase tracking-[0.3em] font-black border-b border-emerald-950 pb-3">
            <span>TEKTRONIX DUAL-TRACE OSCILLOSCOPE // FOURIER HARMONIC SINE SYNTHESIS</span>
            <span className="text-[#38BDF8]">TIMEBASE: 1.0 MS/DIV</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Sine Wave &amp;<br /><span className="text-[#22C55E] drop-shadow-[0_0_20px_#22C55E]">Harmonics</span>
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200/80 max-w-md leading-relaxed font-sans pt-2">
                Pure sinusoidal acoustic vibration tracing mathematical curves across a phosphor screen, combining fundamental frequencies with integer harmonics to construct complex timbres.
              </p>
            </div>

            {/* Frequency Generator Tuning */}
            <div className="p-4 bg-[#0A1F13] border border-emerald-800 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-emerald-400 font-bold uppercase block">CONCERT PITCH</span>
              <div className="text-3xl font-black text-[#22C55E] drop-shadow-[0_0_10px_#22C55E]">{freq} HZ</div>
              <button
                onClick={() => setFreq((f) => (f === 440 ? 880 : f === 880 ? 220 : 440))}
                className="px-4 py-2 bg-[#22C55E] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                TOGGLE OCTAVE ({freq === 440 ? "880Hz A5" : freq === 880 ? "220Hz A3" : "440Hz A4"})
              </button>
            </div>
          </div>
        </header>

        {/* Acoustic Waveform Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "y = A sin(ωt)", label: "Sine Function", sub: "Angular Velocity 2πf" },
            { metric: "λ = 78.4 CM", label: "Wavelength in Air", sub: "Speed of Sound 343 m/s" },
            { metric: "0% THD", label: "Pure Fundamental", sub: "Zero Harmonic Distortion" },
            { metric: "LISSAJOUS", label: "X-Y Phase Plot", sub: "Orthogonal Harmonic Ratio" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#06120B] border border-emerald-900/60 space-y-1">
              <span className="text-[10px] text-[#22C55E] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-base sm:text-lg font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-emerald-400/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Harmonic Series Modules */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              harmonic: "1ST HARMONIC // FUNDAMENTAL",
              desc: "The primary resonant frequency determining the perceived pitch of the musical note without overtones.",
            },
            {
              harmonic: "2ND HARMONIC // OCTAVE",
              desc: "Exactly double the fundamental frequency (880 Hz), vibrating in perfect mathematical 2:1 symmetry.",
            },
            {
              harmonic: "3RD HARMONIC // PERFECT FIFTH",
              desc: "Triple the fundamental frequency (1,320 Hz), adding rich bright harmonic timbre to brass and reed instruments.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#06120B] border border-emerald-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.harmonic}</h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-500/50 uppercase tracking-widest font-bold">
          <span>FOURIER TRANSFORM ACOUSTIC DECOMPOSITION THEOREM</span>
          <span>ALL COMPLEX SOUNDS ARE THE SUM OF SINE WAVES</span>
        </footer>
      </div>
    </div>
  );
};
