"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ShieldAlert, AlertTriangle, Terminal, Activity, Lock, Radio } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CybersecurityWebsiteProps {
  isStandalone?: boolean;
}

export const CybersecurityWebsite: React.FC<CybersecurityWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [mitigatedCount, setMitigatedCount] = useState(14820);

  return (
    <div className="relative min-h-screen w-full bg-[#05080E] text-[#00FF66] font-mono selection:bg-[#FF003C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="cybersecurity" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-5xl mx-auto space-y-6">
        <header className="p-6 rounded-xl bg-[#09101A] border-2 border-[#FF003C] shadow-[0_0_30px_rgba(255,0,60,0.25)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-[#FF003C] animate-pulse" />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#FF003C] text-black text-[10px] font-black uppercase rounded">DEFCON 2</span>
                <h1 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                  GLOBAL SECURITY OPERATIONS CENTER (SOC)
                </h1>
              </div>
              <span className="text-xs text-[#00FF66]">LIVE INTRUSION DETECTION & TELEMETRY STREAM</span>
            </div>
          </div>
          <button
            onClick={() => setMitigatedCount(prev => prev + 120)}
            className="px-4 py-2 bg-[#FF003C] hover:bg-red-600 text-black font-black text-xs uppercase rounded transition-colors"
          >
            TRIGGER MITIGATION
          </button>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          <div className="p-4 rounded-lg bg-[#09101A] border border-[#00FF66]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">ATTACK VECTOR</span>
            <div className="text-lg font-bold text-white">SYN FLOOD</div>
            <span className="text-[10px] text-[#FF003C]">1.2 TBPS PEAK</span>
          </div>
          <div className="p-4 rounded-lg bg-[#09101A] border border-[#00FF66]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">MITIGATED THREATS</span>
            <div className="text-lg font-bold text-[#00FF66]">{mitigatedCount.toLocaleString()}</div>
            <span className="text-[10px] text-emerald-400">EDGE SCRUBBING</span>
          </div>
          <div className="p-4 rounded-lg bg-[#09101A] border border-[#00FF66]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">ACTIVE HONEYPOTS</span>
            <div className="text-lg font-bold text-white">48 DEPLOYED</div>
            <span className="text-[10px] text-sky-400">CAPTURING 0-DAYS</span>
          </div>
          <div className="p-4 rounded-lg bg-[#09101A] border border-[#00FF66]/40 space-y-1">
            <span className="text-[10px] text-neutral-400 font-bold uppercase">SIEM RESPONSE</span>
            <div className="text-lg font-bold text-white">12 MS P99</div>
            <span className="text-[10px] text-emerald-400">ZERO LATENCY</span>
          </div>
        </div>

        {/* Live IOC Alert Log */}
        <div className="p-5 rounded-xl bg-black border border-[#00FF66]/30 space-y-2 text-xs">
          <div className="text-neutral-400 font-bold border-b border-neutral-800 pb-1 flex justify-between">
            <span>TIMESTAMP // SRC IP // DEST PORT // SIGNATURE</span>
            <span className="text-[#00FF66]">FEED: ACTIVE</span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-red-400"><span>14:48:22.102 · 198.51.100.42 → :443</span><span>CVE-2026-3814 REMOTE CODE INJECTION [BLOCKED]</span></div>
            <div className="flex justify-between text-yellow-400"><span>14:48:21.849 · 203.0.113.19 → :22</span><span>SSH BRUTE FORCE RECON 842 ATTEMPTS [RATE-LIMITED]</span></div>
            <div className="flex justify-between text-[#00FF66]"><span>14:48:20.401 · 192.0.2.88 → :8080</span><span>VALID MUTUAL TLS HANDSHAKE ESTABLISHED</span></div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="cybersecurity" />
    </div>
  );
};
