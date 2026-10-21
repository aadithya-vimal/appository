"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Sparkles, Compass, Volume2, Coffee, CloudRain } from "lucide-react";

export const LoFiCassetteTapeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4EFE6] text-[#2C1F16] font-mono selection:bg-[#D97706] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#3D271D] text-[#F4EFE6] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#D97706] transition-all shadow-md"
        >
          ← APPOSITORY // TASCAM-4TRACK-LOFI
        </a>
      )}

      {/* Warm dusty cassette tape layout */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#D6C5B2] rounded-[28px] bg-white/90 p-8 sm:p-14 space-y-6 shadow-sm relative">
          <div className="flex justify-between items-center text-xs text-[#D97706] uppercase tracking-[0.3em] font-bold border-b border-[#EAE0D2] pb-3">
            <span>TASCAM PORTASTUDIO 424 // 4-TRACK CASSETTE TAPE RECORDER</span>
            <span className="flex items-center gap-1.5 text-[#3D271D]">
              <CloudRain className="w-4 h-4 text-slate-500" />
              RAIN ON THE WINDOWPANE // CHILL STUDY BEATS
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-[#2C1F16] leading-none">
            Tape Warble &amp;<br /><span className="text-[#D97706] italic font-serif">Analog Hiss</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Slight pitch drift from rubber capstan belt wow and flutter, warm muffled low-pass filtering, gentle tape saturation compression, and lazy jazz piano chords on rainy Sunday afternoons.
          </p>
        </header>

        {/* 4 Tape Deck Tracks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { track: "TRACK 01 // RHODES PIANO", desc: "Mellow electric piano through vintage Roland CE-2 chorus pedal" },
            { track: "TRACK 02 // BOOM BAP DRUMS", desc: "SP-404 vinyl simulator compression with punchy vinyl crackle" },
            { track: "TRACK 03 // BASSLINE", desc: "Warm upright acoustic bass rolled off at 150 Hz" },
            { track: "TRACK 04 // RAIN SAMPLES", desc: "Binaural rain microphone recording outside bedroom window" },
          ].map((tr, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-[#D6C5B2] space-y-1 shadow-sm">
              <div className="text-xs font-black uppercase text-[#3D271D]">{tr.track}</div>
              <p className="text-[11px] text-neutral-600 leading-relaxed font-sans font-light">{tr.desc}</p>
            </div>
          ))}
        </div>

        {/* Lo-Fi Analog Aesthetics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              element: "WOW AND FLUTTER PITCH DRIFT",
              desc: "Mechanical variations in tape speed causing subtle ±15 cent micro-tonal pitch undulations that give chords a nostalgic, dreamy wobble.",
            },
            {
              element: "MAGNETIC TAPE SATURATION",
              desc: "Pushing ferric oxide tape into gentle analog saturation, smoothly rounding off harsh transients and adding rich harmonic warmth.",
            },
            {
              element: "ROOM REVERB & AMBIENCE",
              desc: "Casual bedroom acoustics with paper cup rustling and coffee mugs placed on wooden desks, grounding music in intimate human spaces.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#D6C5B2] space-y-2 hover:border-[#D97706] transition-colors"
            >
              <h3 className="text-sm font-bold uppercase text-[#2C1F16]">{card.element}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D6C5B2] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>TYPE II HIGH BIAS CHROME TAPE // BEATS TO STUDY / RELAX TO</span>
          <span>CASSETTE A-SIDE PLAYBACK COMPLETE</span>
        </footer>
      </div>
    </div>
  );
};
