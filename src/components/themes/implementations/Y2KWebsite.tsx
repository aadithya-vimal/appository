"use client";

import React, { useState } from "react";
import { Disc, Play, Pause, FastForward, Rewind, Volume2, Sparkles, Radio, Zap } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface Y2KWebsiteProps {
  isStandalone?: boolean;
}

export const Y2KWebsite: React.FC<Y2KWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeEq, setActiveEq] = useState("MEGA BASS");

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#CBD5E1] via-[#E2E8F0] to-[#94A3B8] text-[#0F172A] font-sans selection:bg-[#F43F5E] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="y2k" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Floating Standalone Return Button */}

      {/* Cyber Hardware Deck Chassis */}
      <div className="max-w-4xl mx-auto rounded-[2.5rem] bg-gradient-to-b from-[#E2E8F0] to-[#94A3B8] p-6 sm:p-10 border-4 border-white/80 shadow-[0_20px_50px_rgba(15,23,42,0.25),inset_0_2px_4px_rgba(255,255,255,0.9)] space-y-8">
        {/* Top Metallic Banner */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-white/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#38BDF8] via-white to-[#F43F5E] border-2 border-white flex items-center justify-center shadow-md animate-spin duration-1000">
              <Disc className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#2563EB] to-[#F43F5E]">
                CYBER-SONIC 2000
              </h1>
              <span className="text-[10px] font-mono font-bold text-[#475569] uppercase tracking-widest block">
                DIGITAL STEREO MP3 RIG // REVISION 2.0
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#2563EB] text-white text-xs font-black tracking-wider uppercase shadow-inner flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>HIFI ONLINE</span>
            </span>
          </div>
        </header>

        {/* LCD Screen Visualizer */}
        <div className="p-6 rounded-2xl bg-[#0F172A] border-4 border-[#64748B] shadow-[inset_0_4px_12px_rgba(0,0,0,0.8)] text-[#38BDF8] font-mono relative overflow-hidden space-y-4">
          {/* LCD Scanline effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.03)_50%,rgba(0,0,0,0.3)_50%)] bg-[size:100%_4px] pointer-events-none" />

          <div className="flex items-center justify-between text-xs border-b border-[#38BDF8]/30 pb-2">
            <span>TRACK 04 : MILLENNIUM_DREAMS.MP3</span>
            <span className="animate-pulse font-bold">128 KBPS // 44.1 KHZ</span>
          </div>

          {/* Equalizer Bars Simulation */}
          <div className="flex items-end gap-1.5 h-16 pt-2">
            {[40, 75, 90, 60, 100, 85, 45, 70, 95, 80, 65, 90, 50, 85, 100, 70, 40].map((h, i) => (
              <div
                key={i}
                style={{ height: `${isPlaying ? h : 15}%` }}
                className="flex-1 bg-gradient-to-t from-[#38BDF8] via-[#818CF8] to-[#F43F5E] rounded-t transition-all duration-150"
              />
            ))}
          </div>

          <div className="flex items-center justify-between text-xs pt-1 text-[#94A3B8]">
            <span>TIME: 02:44 / 04:18</span>
            <span>EQ PRESET: [{activeEq}]</span>
          </div>
        </div>

        {/* Hardware Controls & Bubble Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-6 p-4 rounded-2xl bg-gradient-to-b from-white/80 to-white/30 border border-white/80 shadow-md">
          {/* Media Playback Buttons */}
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-gradient-to-b from-white to-[#CBD5E1] border-2 border-white shadow-[0_4px_8px_rgba(0,0,0,0.15)] active:translate-y-0.5 flex items-center justify-center text-[#1E293B]">
              <Rewind className="w-4 h-4 fill-current" />
            </button>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 rounded-full bg-gradient-to-b from-[#38BDF8] via-[#2563EB] to-[#1D4ED8] border-2 border-white shadow-[0_6px_14px_rgba(37,99,235,0.4)] active:translate-y-0.5 flex items-center justify-center text-white"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
            </button>

            <button className="w-10 h-10 rounded-full bg-gradient-to-b from-white to-[#CBD5E1] border-2 border-white shadow-[0_4px_8px_rgba(0,0,0,0.15)] active:translate-y-0.5 flex items-center justify-center text-[#1E293B]">
              <FastForward className="w-4 h-4 fill-current" />
            </button>
          </div>

          {/* EQ Pill Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            {["MEGA BASS", "POP 2000", "CYBER VOCAL"].map((eq) => (
              <button
                key={eq}
                onClick={() => setActiveEq(eq)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                  activeEq === eq
                    ? "bg-gradient-to-r from-[#F43F5E] to-[#FB7185] text-white shadow-[0_4px_10px_rgba(244,63,94,0.4)] border border-white"
                    : "bg-white/80 text-[#475569] border border-white/60 hover:bg-white"
                }`}
              >
                {eq}
              </button>
            ))}
          </div>
        </div>

        {/* Feature Highlights */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-4 rounded-xl bg-white/70 border border-white shadow-sm space-y-1">
            <span className="text-[10px] font-black uppercase text-[#2563EB]">Aesthetic Rule 01</span>
            <h4 className="font-bold text-sm">Chrome Gradients</h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Specular metallic bevels and high-gloss silver reflections celebrate early digital hardware optimism.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/70 border border-white shadow-sm space-y-1">
            <span className="text-[10px] font-black uppercase text-[#F43F5E]">Aesthetic Rule 02</span>
            <h4 className="font-bold text-sm">Bubble Form-Factors</h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Curved pill geometries, tactile jelly buttons, and translucent plastic skins inspired by iMac G3.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white/70 border border-white shadow-sm space-y-1">
            <span className="text-[10px] font-black uppercase text-[#059669]">Aesthetic Rule 03</span>
            <h4 className="font-bold text-sm">Holographic Accents</h4>
            <p className="text-xs text-[#475569] leading-relaxed">
              Iridescent cyber-cyan and electric magenta highlights simulate compact disc data foils.
            </p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="y2k" />
    </div>
  );
};
