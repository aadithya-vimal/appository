"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tv, Sliders, Volume2, RotateCcw } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CrtRetroWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [channel, setChannel] = useState(3);

  return (
    <div className="relative min-h-screen w-full bg-[#0A070E] text-[#E0E7FF] font-mono selection:bg-[#FF0055] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="crt-retro" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Heavy CRT scanline and vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.9)_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* Wooden TV Cabinet Frame */}
        <div className="border-8 border-[#3A1F0D] rounded-3xl bg-[#120B06] p-6 sm:p-8 space-y-6 shadow-[12px_12px_0px_#000]">
          {/* SMPTE Color Bars */}
          <div className="h-10 w-full grid grid-cols-7 border-2 border-black rounded-lg overflow-hidden shadow-inner">
            <div className="bg-[#EBEBEB]" />
            <div className="bg-[#EBEB00]" />
            <div className="bg-[#00EBEB]" />
            <div className="bg-[#00EB00]" />
            <div className="bg-[#EB00EB]" />
            <div className="bg-[#EB0000]" />
            <div className="bg-[#0000EB]" />
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4 border-b border-amber-900/40 pb-4">
            <div>
              <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest block">
                ZENITH SPACE COMMAND // VCR TUNER
              </span>
              <h1 className="text-3xl sm:text-6xl font-black uppercase text-white tracking-tight">
                Retro CRT Television
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setChannel(channel === 3 ? 4 : 3)}
                className="px-4 py-2 rounded bg-amber-600 text-black font-black text-xs uppercase tracking-wider border-2 border-black hover:bg-amber-400"
              >
                CHANNEL: 0{channel} (VHF)
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Composite video ringing, phosphor ghosting trail persistence, analog VHF coil detent clicks, and horizontal sync line roll.
          </p>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              { title: "Vertical Hold", spec: "59.94 Hz V-Sync", desc: "Manual potentiometer dial locking the frame roll when analog transmission loses sync pulse." },
              { title: "Tint / Color Knob", spec: "3.58 MHz NTSC Burst", desc: "Rotary resistor varying demodulation phase between I and Q color difference signals." },
              { title: "RF Modulator", spec: "Ch 3: 61.25 MHz", desc: "Direct coaxial antenna cable connection bridging 1980s game consoles to CRT cathode guns." },
            ].map((card, i) => (
              <div key={i} className="p-5 rounded-xl bg-[#1E110A] border border-amber-900/30 space-y-2">
                <span className="text-[10px] text-amber-400 font-bold uppercase">{card.spec}</span>
                <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="crt-retro" />
    </div>
  );
};
