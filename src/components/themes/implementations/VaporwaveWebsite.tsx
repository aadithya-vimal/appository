"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Play, Volume2, Sparkles, Moon, Sun, Music } from "lucide-react";

interface VaporwaveWebsiteProps {
  isStandalone?: boolean;
}

export const VaporwaveWebsite: React.FC<VaporwaveWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#12072B] text-[#00F0FF] font-sans selection:bg-[#FF71CE] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[#FF71CE] border border-[#FF71CE] text-xs font-bold uppercase tracking-wider hover:bg-[#FF71CE] hover:text-black transition-all shadow-[0_0_15px_#FF71CE]"
        >
          ← APPOSITORY // VAPORWAVE
        </a>
      )}

      {/* CRT Scanline Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,7,43,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[size:100%_4px] pointer-events-none z-20 opacity-60" />

      {/* Wireframe Perspective Sunset Grid */}
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-[linear-gradient(to_bottom,transparent_0%,#FF71CE20_100%),linear-gradient(to_right,#00F0FF30_1px,transparent_1px),linear-gradient(to_bottom,#00F0FF30_1px,transparent_1px)] bg-[size:40px_40px] [transform:perspective(500px)_rotateX(60deg)] origin-bottom pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 rounded-3xl bg-[#241744]/80 border-2 border-[#00F0FF] shadow-[0_0_35px_rgba(0,240,255,0.3)] space-y-4 text-center">
          <div className="text-xs font-mono tracking-[0.4em] uppercase text-[#FF71CE] drop-shadow-[0_0_8px_#FF71CE]">
            リサフランク420 / 現代のコンピュー · AESTHETIC 1988
          </div>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-widest text-[#FFF] drop-shadow-[4px_4px_0px_#FF71CE]">
            FLORAL SHOPPE
          </h1>
          <p className="text-xs sm:text-sm font-mono text-[#01CDFE] max-w-md mx-auto leading-relaxed">
            Slowed-down 80s adult contemporary smooth jazz, Greco-Roman marble busts, Arizona green tea cherry blossoms, and nostalgic consumerism.
          </p>
        </header>

        {/* Cassette Deck Music Player */}
        <div className="p-6 rounded-2xl bg-[#1D0C3A] border border-[#FF71CE] shadow-[0_0_20px_rgba(255,113,206,0.25)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF71CE] to-[#01CDFE] flex items-center justify-center text-black font-black text-xs">
              SIDE A
            </div>
            <div>
              <div className="font-bold text-white text-sm">Macintosh Plus · リサフランク420</div>
              <div className="text-xs text-[#05FFA1] font-mono">03:42 / 07:14 · 44.1kHz 16-Bit</div>
            </div>
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-5 py-2.5 rounded-full bg-[#05FFA1] text-black font-black text-xs uppercase tracking-wider hover:bg-white transition-all shadow-[0_0_15px_#05FFA1]"
          >
            {isPlaying ? "PAUSE TAPE ||" : "PLAY CASSETTE ▶"}
          </button>
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#1A0D33] border border-[#00F0FF]/50 space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Marble Statues</h3>
            <p className="text-xs text-sky-200/80 leading-relaxed font-mono">Helios and Apollo busts adrift in shopping mall atriums.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#1A0D33] border border-[#FF71CE]/50 space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Neon Sunset</h3>
            <p className="text-xs text-pink-200/80 leading-relaxed font-mono">Horizontal striped solar gradients setting behind palm silhouettes.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#1A0D33] border border-[#05FFA1]/50 space-y-2">
            <h3 className="font-bold text-white uppercase text-base">Windows 95 Icons</h3>
            <p className="text-xs text-emerald-200/80 leading-relaxed font-mono">Pixelated dialogue boxes floating over surrealist ocean horizons.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
