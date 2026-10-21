"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Radio, Sparkles, Flame } from "lucide-react";

export const EightiesWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0B0014] text-[#FFFFFF] font-sans selection:bg-[#FF1493] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF1493] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(255,20,147,0.6)]"
        >
          ← APPOSITORY // MTV-80S
        </a>
      )}

      {/* 80s Geometric Neon Chaos */}
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-4 border-[#00FFCC] rounded-3xl bg-[#1A0030] p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#FF1493]">
          <div className="flex justify-between items-center text-xs font-mono text-[#00FFCC] uppercase tracking-[0.3em] font-black border-b-2 border-[#FF1493] pb-3">
            <span>MUSIC TELEVISION // 24-HOUR CABLE BROADCAST</span>
            <span>NEW YORK · AUGUST 1, 1981</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase italic tracking-tight text-white drop-shadow-[5px_5px_0px_#FF1493]">
            I Want My MTV!
          </h1>

          <p className="text-xs sm:text-sm text-[#00FFCC] max-w-xl leading-relaxed font-bold">
            Gated reverb snare drums, neon zebra stripes, keytars, shredded acid-wash denim, geometric Memphis squiggles, and neon pink laser album covers.
          </p>
        </header>

        {/* 80s Cultural Pillars */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Gated Reverb Snare",
              tag: "SSL 4000 CONSOLE",
              desc: "Heavy AMS RMX16 non-linear digital reverb abruptly cut by a hardware noise gate, creating that massive phil-collins drum punch.",
            },
            {
              title: "FM Synth Horns",
              tag: "YAMAHA DX7",
              desc: "Digital 6-operator frequency modulation generating crystal-clear metallic brass stabs and marimba chimes across every pop hit.",
            },
            {
              title: "Aerobics & Spandex",
              tag: "NEON FITNESS",
              desc: "Fluorescent pink leg warmers, headband sweatbands, VHS workout tapes, and high-energy electronic synthesizer aerobics.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#150028] border-3 border-[#FF1493] space-y-2 shadow-[6px_6px_0px_#00FFCC]"
            >
              <span className="text-[10px] font-mono text-[#00FFCC] font-black uppercase block">
                {item.tag}
              </span>
              <h3 className="text-xl font-black uppercase italic text-white">{item.title}</h3>
              <p className="text-xs text-purple-200 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#FF1493] pt-4 flex flex-wrap justify-between text-xs text-purple-400 uppercase tracking-widest font-black">
          <span>VIDEO KILLED THE RADIO STAR</span>
          <span>MAXIMUM 1980S NOSTALGIA</span>
        </footer>
      </div>
    </div>
  );
};
