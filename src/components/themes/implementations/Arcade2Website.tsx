"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Gamepad2, Zap, Trophy, Disc } from "lucide-react";

export const Arcade2Website: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [credits, setCredits] = useState(2);

  return (
    <div className="relative min-h-screen w-full bg-[#0B0D14] text-[#E0E7FF] font-mono selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF007F] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(255,0,127,0.7)]"
        >
          ← APPOSITORY // CANDY-CAB-ASTRO
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#00F0FF] rounded-3xl bg-[#121624] p-8 sm:p-14 space-y-6 shadow-[0_0_30px_rgba(0,240,255,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#00F0FF] uppercase tracking-[0.3em] font-black border-b border-cyan-900/40 pb-3">
            <span>SEGA ASTRO CITY // 29" NANAO 240P CRT CHASSIS</span>
            <span className="text-[#39FF14]">CREDITS: {credits} // INSERT 100¥</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Candy Cab<br /><span className="text-[#FF007F]">Sanwa 6-Key</span>
              </h1>
              <p className="text-xs sm:text-sm text-cyan-200/70 max-w-md leading-relaxed font-sans pt-2">
                Sanwa JLF ball-top joystick, OBSF-30 microswitch snap-in buttons, 15kHz horizontal raster scanlines, and high-stakes Tokyo fighting game tournaments.
              </p>
            </div>

            <button
              onClick={() => setCredits((c) => c + 1)}
              className="px-6 py-3 bg-[#39FF14] text-black font-black uppercase tracking-wider text-xs rounded shadow-[0_0_20px_rgba(57,255,20,0.6)] hover:bg-white transition-colors"
            >
              INSERT 100 YEN COIN (CREDIT +1)
            </button>
          </div>
        </header>

        {/* Fight Stick Move Notation */}
        <div className="border-2 border-white/20 rounded-2xl bg-[#0F131E] p-6 space-y-4">
          <div className="flex justify-between text-xs font-bold uppercase text-[#FF007F] border-b border-neutral-800 pb-2">
            <span>SPECIAL MOVE COMMAND LIST // RYU COMBAT PROTOCOL</span>
            <span>DIFFICULTY: TOURNAMENT STANDARD</span>
          </div>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} text-xs font-mono`}>
            <div className="p-4 bg-[#141828] border border-cyan-900/40 rounded-xl space-y-1">
              <span className="text-neutral-400 block">HADOKEN (SURGE FIST)</span>
              <div className="text-lg font-black text-cyan-300">↓ ↘ → + PUNCH</div>
              <div className="text-[11px] text-neutral-400">Projectile: 75 DMG · 11 Frame Startup</div>
            </div>
            <div className="p-4 bg-[#141828] border border-cyan-900/40 rounded-xl space-y-1">
              <span className="text-neutral-400 block">SHORYUKEN (DRAGON PUNCH)</span>
              <div className="text-lg font-black text-yellow-300">→ ↓ ↘ + PUNCH</div>
              <div className="text-[11px] text-neutral-400">Anti-Air Invulnerable: Frames 1-5</div>
            </div>
            <div className="p-4 bg-[#141828] border border-cyan-900/40 rounded-xl space-y-1">
              <span className="text-neutral-400 block">TATSUMAKI (HURRICANE KICK)</span>
              <div className="text-lg font-black text-[#FF007F]">↓ ↙ ← + KICK</div>
              <div className="text-[11px] text-neutral-400">Airborne Flurry: Armor Break</div>
            </div>
          </div>
        </div>

        <footer className="border-t border-white/20 pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-black">
          <span>AKIHABARA CLUB SEGA 1994 // 2-PLAYER VERSUS LINKED CAB</span>
          <span>INSERT COIN TO CONTINUE // COUNTDOWN: 09</span>
        </footer>
      </div>
    </div>
  );
};
