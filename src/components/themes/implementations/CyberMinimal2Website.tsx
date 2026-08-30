"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Terminal, Shield, Cpu, Activity } from "lucide-react";

interface CyberMinimal2WebsiteProps {
  isStandalone?: boolean;
}

export const CyberMinimal2Website: React.FC<CyberMinimal2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#00E5FF] font-mono selection:bg-[#00E5FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#00E5FF] border border-[#00E5FF] text-xs font-bold uppercase tracking-wider hover:bg-[#00E5FF] hover:text-black transition-all shadow-[0_0_12px_#00E5FF]"
        >
          ← APPOSITORY // CYBER-MIN-II
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 border border-[#00E5FF]/40 bg-[#050B14] space-y-4 shadow-[0_0_25px_rgba(0,229,255,0.15)]">
          <div className="flex justify-between items-center text-xs text-[#00E5FF]/70 border-b border-[#00E5FF]/30 pb-2">
            <span>SUBNET ARCHITECTURE v4.8</span>
            <span>INTERFACE: TUN0</span>
            <span>BANDWIDTH: 100 GBPS</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Vector Stream Zero
          </h1>
          <p className="text-xs sm:text-sm text-sky-200/80 max-w-xl leading-relaxed">
            Ultra-pure monospaced layout: high-density raw network packet telemetry, memory-mapped I/O registers, and zero visual friction.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 bg-black border border-[#00E5FF]/30 space-y-2">
            <span className="text-[10px] text-sky-400 font-bold uppercase">ZERO-COPY I/O</span>
            <h3 className="font-bold text-white text-base">eBPF Packet Ring</h3>
            <p className="text-xs text-sky-200/80">Kernel bypass routing packets straight to userland memory buffers.</p>
          </div>
          <div className="p-5 bg-black border border-[#00E5FF]/30 space-y-2">
            <span className="text-[10px] text-sky-400 font-bold uppercase">REGISTER TRACE</span>
            <h3 className="font-bold text-white text-base">AVX-512 Vectors</h3>
            <p className="text-xs text-sky-200/80">512-bit SIMD matrix calculations running concurrent payload hashes.</p>
          </div>
          <div className="p-5 bg-black border border-[#00E5FF]/30 space-y-2">
            <span className="text-[10px] text-sky-400 font-bold uppercase">CLOCK JITTER</span>
            <h3 className="font-bold text-white text-base">&lt; 2 Nanoseconds</h3>
            <p className="text-xs text-sky-200/80">Atomic clock synchronized PTP timestamps across global peer nodes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
