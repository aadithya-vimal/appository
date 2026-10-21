"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertOctagon, Terminal, RefreshCw, Zap } from "lucide-react";

interface GlitchArtWebsiteProps {
  isStandalone?: boolean;
}

export const GlitchArtWebsite: React.FC<GlitchArtWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [corrupting, setCorrupting] = useState(false);

  const triggerGlitch = () => {
    setCorrupting(true);
    setTimeout(() => setCorrupting(false), 400);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0D001A] text-[#00FF66] font-mono selection:bg-[#FF0055] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#00FF66] border border-[#00FF66] text-xs font-bold uppercase tracking-wider hover:bg-[#FF0055] hover:text-black transition-all shadow-[0_0_15px_#00FF66]"
        >
          ← APPOSITORY // DATAMOSH
        </a>
      )}

      {/* Cathode Ray Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(13,0,26,0)_50%,rgba(0,0,0,0.6)_50%)] bg-[size:100%_4px] pointer-events-none z-20" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className={`p-8 sm:p-12 rounded-2xl bg-[#1A0033] border-4 border-[#FF0055] shadow-[0_0_40px_rgba(255,0,85,0.35)] space-y-4 ${corrupting ? "translate-x-3 -translate-y-2 skew-x-6" : ""} transition-transform`}>
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF0055] block">
            KERNEL PANIC · I-FRAME DELETION & BYTE DRIFT
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#FF0055]">
            DATAMOSHED
          </h1>
          <p className="text-xs sm:text-sm text-pink-200 max-w-xl leading-relaxed">
            Deliberate video codec corruption: stripping AVI keyframes to smear motion vectors, byte-shifting JPEG headers, and raw audio buffer feedback.
          </p>
        </header>

        {/* Corrupt Memory Buffer Trigger */}
        <div className="flex justify-center">
          <button
            onClick={triggerGlitch}
            className="px-6 py-3 rounded-full bg-[#FF0055] text-white font-black text-xs uppercase tracking-wider hover:bg-[#00FF66] hover:text-black transition-all shadow-[0_0_20px_#FF0055]"
          >
            CORRUPT MEMORY BUFFER ⚡
          </button>
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-xl bg-black border-2 border-[#FF0055] space-y-2">
            <h3 className="font-black text-lg text-white uppercase">P-Frame Smear</h3>
            <p className="text-xs text-pink-200/80 leading-relaxed">Motion vector deltas applied endlessly to persisting ghost pixels.</p>
          </div>
          <div className="p-6 rounded-xl bg-black border-2 border-[#00FF66] space-y-2">
            <h3 className="font-black text-lg text-white uppercase">RGB Channel Split</h3>
            <p className="text-xs text-emerald-200/80 leading-relaxed">Red, green, and blue framebuffer planes displaced along horizontal axis.</p>
          </div>
          <div className="p-6 rounded-xl bg-black border-2 border-[#00F0FF] space-y-2">
            <h3 className="font-black text-lg text-white uppercase">Hex Byte Injection</h3>
            <p className="text-xs text-sky-200/80 leading-relaxed">Randomized hexadecimal values written into compressed image payload chunks.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
