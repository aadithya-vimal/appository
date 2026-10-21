"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Play, Pause, FastForward, Rewind } from "lucide-react";

export const VhsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-[#33FF33] font-mono selection:bg-[#33FF33] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#33FF33] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // VHS-TAPE
        </a>
      )}

      {/* Simulated VHS Static Noise Bar */}
      <div className="absolute top-1/3 left-0 w-full h-8 bg-[repeating-linear-gradient(90deg,#33FF33_0px,#000_2px,#fff_3px,#000_4px)] opacity-20 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-full h-6 bg-[repeating-linear-gradient(90deg,#000_0px,#33FF33_2px,#fff_4px,#000_6px)] opacity-15 pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        {/* On-Screen Display (OSD) Header */}
        <header className="border-4 border-[#33FF33]/40 rounded-2xl bg-[#0A100A] p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-black tracking-widest text-[#33FF33] border-b border-[#33FF33]/20 pb-3">
            <span className="flex items-center gap-2">
              {isPlaying ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
              {isPlaying ? "PLAY  ▶" : "PAUSE ❚❚"}
            </span>
            <span>SP &nbsp;0:24:18</span>
            <span>AUTO-TRACKING OK</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[3px_3px_0px_#00FF66]">
            VHS Magnetic Tape
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Helical scan video head drum rotation, magnetic tape azimuth offset recording, analog chroma subcarrier phase jitter, and Hi-Fi stereo audio tracks.
          </p>

          <div className="pt-2 flex gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-1.5 rounded bg-[#33FF33] text-black font-black text-xs uppercase tracking-wider hover:bg-white transition-colors"
            >
              {isPlaying ? "PAUSE TAPE" : "RESUME PLAY"}
            </button>
          </div>
        </header>

        {/* Cassette Tape Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Helical Head Drum",
              spec: "1,800 RPM Rotation",
              desc: "Two spinning ferrite video heads writing diagonal magnetic tracks across 1/2-inch polyester tape.",
            },
            {
              title: "Hi-Fi Audio Carrier",
              spec: "FM Depth Multiplex",
              desc: "Stereo audio recorded beneath the video layer providing 20Hz-20kHz dynamic range exceeding 70dB.",
            },
            {
              title: "Tracking Alignment",
              spec: "Control Track Pulses",
              desc: "Linear servo pulses along the bottom tape edge maintaining exact head-to-track phase synchronization.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#0A100A] border border-[#33FF33]/30 space-y-2">
              <span className="text-[10px] text-[#33FF33]/70 font-bold uppercase">{card.spec}</span>
              <h3 className="text-base font-black text-white uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#33FF33]/20 pt-4 flex flex-wrap justify-between text-xs text-[#33FF33]/60 uppercase tracking-widest font-bold">
          <span>T-120 BLANK CASSETTE // MADE IN JAPAN</span>
          <span>PLEASE BE KIND, REWIND</span>
        </footer>
      </div>
    </div>
  );
};
