"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, ShieldAlert, Cpu, Radio, Zap } from "lucide-react";

export const DarkTechTerminalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05080D] text-[#E0EAF6] font-mono selection:bg-[#22C55E] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#22C55E] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(34,197,94,0.6)]"
        >
          ← APPOSITORY // SOC-THREAT-MATRIX
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-emerald-500/50 rounded-3xl bg-[#09101A] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#22C55E] uppercase tracking-[0.3em] font-black border-b border-emerald-900/40 pb-3">
            <span>SOC GLOBAL THREAT HUNTING MATRIX // AIR-GAPPED KERNEL MONITOR</span>
            <span className="text-red-400 animate-pulse">ZERO-DAY ALERT: CVE-2024-3094</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Kernel Probe &amp;<br /><span className="text-[#22C55E]">Packet Sniffer</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            eBPF system call telemetry tracing raw memory injections, memory-mapped I/O registers, reverse assembly heuristics, and automatic endpoint quarantine locks.
          </p>
        </header>

        {/* Live Network Stream Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "1.4M PKT/S", label: "Network Throughput", sub: "100 Gbps Interface" },
            { metric: "0 LATENCY", label: "Kernel Intercept", sub: "Ring 0 eBPF Filter" },
            { metric: "48 HOSTS", label: "Quarantined Nodes", sub: "Lateral Movement Blocked" },
            { metric: "99.98%", label: "Signature Efficacy", sub: "Zero False Positives" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0B1522] border border-emerald-900/40 space-y-1">
              <span className="text-[10px] text-[#22C55E] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Live Attack Intercept Logs */}
        <div className="border border-emerald-900/40 rounded-2xl bg-[#080E17] p-6 space-y-3">
          <div className="flex justify-between items-center text-xs font-bold uppercase text-[#06B6D4] border-b border-slate-800 pb-2">
            <span>REAL-TIME INTRUSION DETECTION LOG</span>
            <span className="text-emerald-400">STATUS: ACTIVE SEVERANCE</span>
          </div>

          <div className="space-y-2 text-xs font-mono">
            <div className="p-3 bg-[#0D1624] rounded-lg border-l-4 border-red-500 flex justify-between items-center">
              <div>
                <span className="text-red-400 font-bold">[CRITICAL DROP]</span> Remote Code Execution attempt via malicious liblzma payload
              </div>
              <span className="text-slate-500">10:58:22 UTC</span>
            </div>
            <div className="p-3 bg-[#0D1624] rounded-lg border-l-4 border-emerald-500 flex justify-between items-center">
              <div>
                <span className="text-emerald-400 font-bold">[ISOLATED]</span> Endpoint `prod-db-us-east-04` severed from default VPC gateway
              </div>
              <span className="text-slate-500">10:58:24 UTC</span>
            </div>
          </div>
        </div>

        <footer className="border-t border-emerald-900/40 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>CYBER COMMAND DEFENSE SUITE // CRYPTOGRAPHIC CHAIN OF CUSTODY</span>
          <span>AIR-GAP LINK SECURE</span>
        </footer>
      </div>
    </div>
  );
};
