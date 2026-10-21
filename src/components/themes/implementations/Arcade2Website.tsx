"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface Arcade2WebsiteProps {
  isStandalone?: boolean;
}

const buttons = [
  { id: "P1", color: "bg-[#FF007F]", label: "LP" },
  { id: "P2", color: "bg-[#FF007F]", label: "MP" },
  { id: "P3", color: "bg-[#FF007F]", label: "HP" },
  { id: "K1", color: "bg-[#00F0FF]", label: "LK" },
  { id: "K2", color: "bg-[#00F0FF]", label: "MK" },
  { id: "K3", color: "bg-[#00F0FF]", label: "HK" },
];

const moves = [
  { name: "HADOKEN (SURGE FIST)", input: "↓ ↘ → + PUNCH", meta: "Projectile: 75 DMG · 11 Frame Startup", color: "text-cyan-300" },
  { name: "SHORYUKEN (DRAGON PUNCH)", input: "→ ↓ ↘ + PUNCH", meta: "Anti-Air Invulnerable: Frames 1-5", color: "text-yellow-300" },
  { name: "TATSUMAKI (HURRICANE KICK)", input: "↓ ↙ ← + KICK", meta: "Airborne Flurry: Armor Break", color: "text-[#FF007F]" },
];

export const Arcade2Website: React.FC<Arcade2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [credits, setCredits] = useState(2);
  const [pressed, setPressed] = useState<string | null>(null);

  const toggle = (id: string) => setPressed((p) => (p === id ? null : id));

  return (
    <div className="relative min-h-screen w-full bg-[#0B0D14] text-[#E0E7FF] font-mono selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF007F] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(255,0,127,0.7)]"
        >
          ← APPOSITORY // CANDY-CAB-ASTRO
        </a>
      )}

      <div className="max-w-5xl mx-auto space-y-10 pt-14">
        <div className="border-4 border-[#00F0FF] bg-gradient-to-b from-[#1A2036] to-[#121624] p-1.5 shadow-[0_0_40px_rgba(0,240,255,0.35)]">
          <div className="border-2 border-[#FF007F]/60 bg-[#0F131E] px-6 py-8 sm:py-10 text-center space-y-3 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-1 bg-[repeating-linear-gradient(90deg,#FF007F_0_12px,#00F0FF_12px_24px,#39FF14_24px_36px)]" />
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#39FF14] font-black animate-pulse">
              ★ SEGA ASTRO CITY // 29&quot; NANAO 240P CRT CHASSIS ★
            </div>
            <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white leading-none">
              Candy Cab
              <br />
              <span className="text-[#FF007F]">Sanwa 6-Key</span>
            </h1>
            <p className="text-xs sm:text-sm text-cyan-200/70 max-w-lg mx-auto leading-relaxed font-sans">
              Sanwa JLF ball-top joystick, OBSF-30 microswitch snap-in buttons, 15kHz horizontal raster scanlines, and high-stakes Tokyo fighting game tournaments.
            </p>
          </div>
        </div>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-[1.1fr_0.9fr]"}`}>
          <section className="border-2 border-white/20 bg-[#0F131E] p-6 space-y-5">
            <div className="flex justify-between text-xs font-bold uppercase text-[#FF007F] border-b border-neutral-800 pb-2">
              <span>CONTROL PANEL TOP-DOWN DIAGRAM</span>
              <span className="text-neutral-500">SANWA P/N: JLF-TP-8YT</span>
            </div>
            <div className="flex items-center gap-6 sm:gap-10">
              <div className="shrink-0">
                <div
                  onClick={() => toggle("JOY")}
                  className={`w-24 h-24 rounded-full border-4 border-white/40 bg-gradient-to-b from-[#E8ECF8] to-[#8892B0] shadow-[0_6px_0_rgba(0,0,0,0.6)] flex items-center justify-center cursor-pointer transition-transform ${
                    pressed === "JOY" ? "-translate-y-1 shadow-none" : "active:translate-y-1"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#FF007F] border-2 border-white/70 shadow-inner" />
                </div>
                <div className="text-center text-[10px] text-neutral-400 uppercase mt-2 font-bold">8-WAY JLF</div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {buttons.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => toggle(b.id)}
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${b.color} border-2 border-white/60 text-black text-[10px] font-black shadow-[0_4px_0_rgba(0,0,0,0.5)] transition-transform ${
                      pressed === b.id ? "translate-y-1 shadow-none brightness-125" : "active:translate-y-1"
                    }`}
                    aria-label={b.id}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-[10px] uppercase text-neutral-500 tracking-widest">
              ACTIVE INPUT: <span className="text-[#39FF14]">{pressed ?? "IDLE"}</span> · MICROSWITCH: OMRON D2F
            </p>
          </section>

          <section className="border-2 border-white/20 bg-[#0F131E] p-6 space-y-4">
            <div className="flex justify-between text-xs font-bold uppercase text-[#00F0FF] border-b border-neutral-800 pb-2">
              <span>COIN DOOR / SERVICE PANEL</span>
              <span className="text-[#39FF14]">CREDITS: {credits}</span>
            </div>
            <button
              onClick={() => setCredits((c) => c + 1)}
              className="w-full px-6 py-3 bg-[#39FF14] text-black font-black uppercase tracking-wider text-xs shadow-[0_0_20px_rgba(57,255,20,0.6)] hover:bg-white transition-colors"
            >
              INSERT 100 YEN COIN (CREDIT +1)
            </button>
            <ul className="text-[11px] space-y-1.5 text-neutral-400 uppercase">
              <li className="flex justify-between border-b border-neutral-800/60 pb-1"><span>MONITOR</span><span className="text-white">NANAO MS9-29 15KHZ</span></li>
              <li className="flex justify-between border-b border-neutral-800/60 pb-1"><span>STEREO OUT</span><span className="text-white">YM2203 FM + DELTA</span></li>
              <li className="flex justify-between border-b border-neutral-800/60 pb-1"><span>CABINET</span><span className="text-white">ASTRO CITY BLAST</span></li>
              <li className="flex justify-between"><span>CONTROL</span><span className="text-white">2P VERSUS LINKED</span></li>
            </ul>
          </section>
        </div>

        <section className="border-2 border-white/20 bg-[#0F131E] p-6 space-y-3">
          <div className="flex justify-between text-xs font-bold uppercase text-[#FF007F] border-b border-neutral-800 pb-2">
            <span>SPECIAL MOVE COMMAND LIST // RYU COMBAT PROTOCOL</span>
            <span className="text-neutral-500">DIFFICULTY: TOURNAMENT STANDARD</span>
          </div>
          {moves.map((m, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 py-2 border-b border-neutral-800/60 last:border-b-0">
              <span className="text-[10px] text-neutral-400 uppercase w-64 shrink-0">{m.name}</span>
              <span className={`text-base font-black ${m.color}`}>{m.input}</span>
              <span className="text-[11px] text-neutral-500 sm:ml-auto">{m.meta}</span>
            </div>
          ))}
        </section>

        <footer className="border-t border-white/20 pt-6 flex flex-wrap justify-between gap-2 text-xs text-neutral-500 uppercase tracking-widest font-black">
          <span>AKIHABARA CLUB SEGA 1994 // 2-PLAYER VERSUS LINKED CAB</span>
          <span>INSERT COIN TO CONTINUE // COUNTDOWN: 09</span>
        </footer>
      </div>
    </div>
  );
};
