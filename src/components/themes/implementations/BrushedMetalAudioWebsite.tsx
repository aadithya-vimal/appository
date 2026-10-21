"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Volume2, Sliders, Radio, Disc } from "lucide-react";

export const BrushedMetalAudioWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [volume, setVolume] = useState(-18);

  return (
    <div className="relative min-h-screen w-full bg-[#1A1D24] text-[#E5E7EB] font-mono selection:bg-[#0D9488] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#E5E7EB] text-[#111827] text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#0D9488] hover:text-white transition-all shadow-md"
        >
          ← APPOSITORY // HAIRLINE-ALUMINUM
        </a>
      )}

      {/* Linear hairline brushed aluminum texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#9CA3AF] rounded-2xl bg-gradient-to-r from-[#D1D5DB] via-[#E5E7EB] to-[#CBD5E1] p-8 sm:p-14 space-y-6 text-[#111827] shadow-2xl relative">
          <div className="flex justify-between items-center text-xs text-[#0D9488] uppercase tracking-[0.3em] font-black border-b-2 border-[#9CA3AF] pb-3">
            <span>REFERENCE STEREO AMPLIFIER // 10MM HAIRLINE BRUSHED FACEPLATE</span>
            <span className="text-[#111827]">DUAL MONO CLASS-A TOPOLOGY</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#111827] leading-none">
                Hairline Grain &amp;<br /><span className="text-[#0D9488]">Knurled Knobs</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-700 max-w-md leading-relaxed font-sans pt-2">
                Linear mechanical brush grain running horizontally across solid aircraft aluminum, stepped precision attenuators, and dual analog needle VU meters.
              </p>
            </div>

            {/* Knurled Volume Control */}
            <div className="p-5 bg-white/90 border-2 border-[#9CA3AF] rounded-2xl text-center space-y-2 shadow-md">
              <span className="text-[10px] text-neutral-500 font-bold uppercase block">STEPPED ATTENUATOR</span>
              <div className="text-3xl font-black text-[#111827]">{volume} DB</div>
              <button
                onClick={() => setVolume((v) => (v >= 0 ? -36 : v + 6))}
                className="px-4 py-2 bg-[#111827] text-white font-bold text-xs uppercase rounded hover:bg-[#0D9488] transition-colors"
              >
                ROTATE VOLUME (+6DB)
              </button>
            </div>
          </div>
        </header>

        {/* Dual Analog VU Meters */}
        <div className="border-2 border-slate-700 rounded-2xl bg-[#0F131A] p-8 space-y-4 shadow-xl">
          <div className="flex justify-between text-xs font-bold uppercase text-[#0D9488] border-b border-slate-800 pb-2">
            <span>ANALOG NEEDLE BALANCED VU METERS</span>
            <span>0 DB REFERENCE = 200 WATTS @ 8 OHMS</span>
          </div>

          <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
            {["LEFT CHANNEL OUTPUT", "RIGHT CHANNEL OUTPUT"].map((ch, i) => (
              <div key={i} className="p-6 bg-[#161D27] border border-slate-700 rounded-xl space-y-2 text-center">
                <span className="text-[10px] text-neutral-400 font-bold tracking-widest">{ch}</span>
                <div className="h-16 flex items-end justify-center pb-2 bg-[#0C1017] rounded border border-slate-800 relative overflow-hidden">
                  <div className="absolute inset-x-0 top-2 flex justify-between px-4 text-[10px] text-[#0D9488] font-bold">
                    <span>-20dB</span>
                    <span>-10dB</span>
                    <span>-3dB</span>
                    <span className="text-red-400">0dB</span>
                    <span className="text-red-500">+3dB</span>
                  </div>
                  <div className="w-0.5 h-12 bg-amber-400 origin-bottom transform rotate-[15deg] shadow-[0_0_8px_#FBBF24]" />
                </div>
                <div className="text-xs text-slate-400 font-mono">PEAK TRANSIENT: -6 DB</div>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>TOTAL HARMONIC DISTORTION: 0.002% @ 1KHZ FULL POWER</span>
          <span>CHASSIS ISOLATION SPIKES FITTED</span>
        </footer>
      </div>
    </div>
  );
};
