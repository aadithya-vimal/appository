"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, CheckCircle2, Cpu, HardDrive, Thermometer } from "lucide-react";

export const SystemDiagnosticsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080B10] text-[#D8E2EE] font-mono selection:bg-[#0EA5E9] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#0EA5E9] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // SYS-DIAG
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-sky-900/40 rounded-2xl bg-[#0E131E] p-6 sm:p-8 space-y-3 shadow-xl">
          <div className="flex justify-between items-center text-xs text-[#0EA5E9] font-bold uppercase tracking-widest border-b border-slate-800 pb-3">
            <span>HARDWARE POST DIAGNOSTICS // BIOS VER 4.12</span>
            <span className="text-emerald-400">STATUS: ALL SUBSYSTEMS PASSED</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            System Diagnostics
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            SMART NVMe solid-state telemetry, DDR5 ECC memory scrub sweeps, VRM multiphase thermal diode readings, and PCIe lane link negotiation.
          </p>
        </header>

        {/* Diagnostic sensor cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "CPU Die Temp", val: "41.8°C", sub: "Tjunction Max: 100°C" },
            { label: "VRM Multiphase", val: "52.4°C", sub: "16-Phase DrMOS" },
            { label: "PCIe Bus Link", val: "Gen 5 ×16", sub: "32 GT/s Link Speed" },
            { label: "SMART Wear Level", val: "99% Health", sub: "0 Reallocated Sectors" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#0E131E] border border-slate-800 space-y-1">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-[#0EA5E9]">{item.val}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Subsystem self-test status list */}
        <div className="border border-slate-800 rounded-xl bg-[#0E131E] p-6 space-y-3 text-xs">
          <div className="text-slate-400 font-bold uppercase border-b border-slate-800 pb-2">
            Automated Diagnostic Sequence Results
          </div>

          {[
            { test: "DDR5 ECC Scrubbing Pass 1/1", result: "PASS (0 Single-bit errors, 0 Multi-bit)", time: "0.4s" },
            { test: "TPM 2.0 Cryptographic Attestation", result: "PASS (Endorsement Key Verified)", time: "0.1s" },
            { test: "BMC IPMI Out-of-Band Heartbeat", result: "PASS (Dedicated NIC Link Up)", time: "0.2s" },
            { test: "Redundant PSU Load Sharing Test", result: "PASS (PSU 1: 240W, PSU 2: 240W Balanced)", time: "0.3s" },
          ].map((row, i) => (
            <div key={i} className="flex justify-between items-center py-1 border-b border-slate-800/40">
              <span className="font-bold text-white">{row.test}</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {row.result}
              </span>
              <span className="text-slate-500">{row.time}</span>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>LOG LOCATION: /var/log/boot.diag</span>
          <span>SYSTEM READY FOR KERNEL EXECUTION</span>
        </footer>
      </div>
    </div>
  );
};
