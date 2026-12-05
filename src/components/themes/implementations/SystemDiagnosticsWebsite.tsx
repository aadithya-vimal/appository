"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, CheckCircle2, Cpu, HardDrive, Thermometer } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SystemDiagnosticsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080B10] text-[#D8E2EE] font-mono selection:bg-[#0EA5E9] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="system-diagnostics" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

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
      </div>
      </div>
      <ThemeEcosystemSuite slug="system-diagnostics" footerNote={"LOG LOCATION: /var/log/boot.diag SYSTEM READY FOR KERNEL EXECUTION"} />
    </div>
  );
};
