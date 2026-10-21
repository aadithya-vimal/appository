"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ShieldAlert, Terminal, Lock, Activity, Zap } from "lucide-react";

interface DarkCyberWebsiteProps {
  isStandalone?: boolean;
}

export const DarkCyberWebsite: React.FC<DarkCyberWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#030305] text-[#9D4EDD] font-mono selection:bg-[#9D4EDD] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#9D4EDD] border border-[#9D4EDD] text-xs font-bold uppercase tracking-wider hover:bg-[#9D4EDD] hover:text-black transition-all shadow-[0_0_15px_rgba(157,78,221,0.3)]"
        >
          ← APPOSITORY // SHADOW-NET
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-2xl bg-[#0A0712] border-2 border-[#9D4EDD] shadow-[0_0_40px_rgba(157,78,221,0.25)] space-y-4">
          <div className="flex justify-between items-center text-xs text-[#9D4EDD]/80 border-b border-[#9D4EDD]/40 pb-2">
            <span>OFFENSIVE WARFARE EXPLOIT RUNNER</span>
            <span>TARGET: SCADA GATEWAY 10.42.0.1</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Subterranean Cyber
          </h1>
          <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
            Zero-day exploit payload assembly, air-gap electromagnetic side-channel eavesdropping, and covert packet interception rings.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-xl bg-[#0A0712] border border-[#9D4EDD]/40 space-y-2">
            <span className="text-[10px] text-purple-400 font-bold uppercase">EXPLOIT STACK</span>
            <h3 className="font-bold text-white text-base">ROP Chain Generator</h3>
            <p className="text-xs text-purple-200/80 leading-relaxed">Automated return-oriented programming gadgets bypassing kernel ASLR protection.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0A0712] border border-[#9D4EDD]/40 space-y-2">
            <span className="text-[10px] text-purple-400 font-bold uppercase">EXFILTRATION</span>
            <h3 className="font-bold text-white text-base">DNS Tunneling</h3>
            <p className="text-xs text-purple-200/80 leading-relaxed">Encrypted base64 chunks encoded directly into legitimate recursive DNS query payloads.</p>
          </div>
          <div className="p-6 rounded-xl bg-[#0A0712] border border-[#9D4EDD]/40 space-y-2">
            <span className="text-[10px] text-purple-400 font-bold uppercase">IMPLANT STATUS</span>
            <h3 className="font-bold text-white text-base">Firmware Persistence</h3>
            <p className="text-xs text-purple-200/80 leading-relaxed">UEFI flash memory hooks surviving complete operating system reinstalls.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
