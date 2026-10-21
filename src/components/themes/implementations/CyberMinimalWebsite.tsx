"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, Shield, Cpu, Lock, Activity } from "lucide-react";

interface CyberMinimalWebsiteProps {
  isStandalone?: boolean;
}

export const CyberMinimalWebsite: React.FC<CyberMinimalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#00FF66] font-mono selection:bg-[#00FF66] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#00FF66] border border-[#00FF66] text-xs font-bold uppercase tracking-wider hover:bg-[#00FF66] hover:text-black transition-all shadow-[0_0_10px_#00FF66]"
        >
          ← APPOSITORY // CYBER-MINIMAL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 border border-[#00FF66]/50 bg-black space-y-4 shadow-[0_0_20px_rgba(0,255,102,0.15)]">
          <div className="flex justify-between items-center text-xs text-[#00FF66]/70 border-b border-[#00FF66]/30 pb-2">
            <span>SECURE SHELL v2.4</span>
            <span>NODE: TOKYO-NET-09</span>
            <span>STATUS: ENCRYPTED</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Cyber Minimalist
          </h1>
          <p className="text-xs sm:text-sm text-[#00FF66]/80 max-w-xl leading-relaxed">
            Eliminating flashy cyberpunk clutter in favor of stripped-down, high-throughput command interfaces, encrypted datagrams, and phosphor clarity.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 bg-black border border-[#00FF66]/40 space-y-2">
            <span className="text-[10px] text-[#00FF66]/70 font-bold uppercase">SIGNAL INTEGRITY</span>
            <h3 className="font-bold text-white text-base">Noise Elimination</h3>
            <p className="text-xs text-[#00FF66]/80">Zero decorative bloom or artificial chromatic aberration.</p>
          </div>
          <div className="p-5 bg-black border border-[#00FF66]/40 space-y-2">
            <span className="text-[10px] text-[#00FF66]/70 font-bold uppercase">CIPHER SUITE</span>
            <h3 className="font-bold text-white text-base">ChaCha20-Poly1305</h3>
            <p className="text-xs text-[#00FF66]/80">Authenticated 256-bit symmetric stream ciphering.</p>
          </div>
          <div className="p-5 bg-black border border-[#00FF66]/40 space-y-2">
            <span className="text-[10px] text-[#00FF66]/70 font-bold uppercase">LATENCY PROFILE</span>
            <h3 className="font-bold text-white text-base">Zero RTT Handshake</h3>
            <p className="text-xs text-[#00FF66]/80">Immediate raw TCP socket execution without overhead.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
