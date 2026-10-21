"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, Shield, Cpu, HardDrive } from "lucide-react";

export const UtilityConsoleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [cmd, setCmd] = useState("ps aux --sort=-%mem");

  return (
    <div className="relative min-h-screen w-full bg-[#050805] text-[#33FF66] font-mono selection:bg-[#33FF66] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#33FF66] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // CONSOLE
        </a>
      )}

      {/* Phosphor CRT scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,32,18,0)_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] pointer-events-none opacity-40" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="border border-[#33FF66]/40 p-6 bg-[#091009] space-y-3">
          <div className="flex justify-between items-center text-[10px] border-b border-[#33FF66]/20 pb-2">
            <span>SYSCON TTY1 // LINUX 6.6.14-ARCH1-1</span>
            <span>UPTIME: 184 DAYS 12:40:11</span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-[#33FF66]">
            Utility Console
          </h1>

          <p className="text-xs text-[#33FF66]/70 max-w-xl leading-relaxed">
            Bare-metal diagnostics, kernel ring buffer introspection, IPC socket monitors, and deterministic process thread affinity maps.
          </p>
        </header>

        {/* Process table simulation */}
        <div className="border border-[#33FF66]/40 p-4 bg-[#070D07] text-xs space-y-2 overflow-x-auto">
          <div className="text-[10px] text-[#33FF66]/50 uppercase tracking-wider pb-1 border-b border-[#33FF66]/20 flex justify-between">
            <span>PID &nbsp;USER &nbsp;&nbsp;&nbsp;CPU% &nbsp;MEM% &nbsp;VSZ &nbsp;&nbsp;&nbsp;RSS &nbsp;TTY &nbsp;&nbsp;STAT START &nbsp;COMMAND</span>
            <span>TOTAL PROCS: 284</span>
          </div>
          <div className="space-y-1 font-mono text-[11px]">
            <div>&nbsp; 1 &nbsp;root &nbsp;&nbsp;&nbsp;0.0 &nbsp;&nbsp;0.1 &nbsp;168440 &nbsp;11200 ? &nbsp;&nbsp;Ss &nbsp;&nbsp;Mar12 &nbsp;/sbin/init</div>
            <div>312 &nbsp;daemon &nbsp;0.2 &nbsp;&nbsp;1.4 &nbsp;512900 &nbsp;84200 ? &nbsp;&nbsp;Sl &nbsp;&nbsp;Mar12 &nbsp;/usr/bin/scada-broker</div>
            <div>840 &nbsp;sysops &nbsp;4.8 &nbsp;&nbsp;8.2 &nbsp;204810 &nbsp;49120 tty1 R+ &nbsp;&nbsp;10:24 &nbsp;htop --delay=10</div>
            <div>992 &nbsp;kworker 0.1 &nbsp;&nbsp;0.0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0 ? &nbsp;&nbsp;I &nbsp;&nbsp;&nbsp;10:25 &nbsp;[kworker/u16:2]</div>
          </div>
        </div>

        {/* Hardware meters */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { metric: "1.8% / 64 CORES", label: "CPU Interrupt Load", sub: "IRQ affinity locked" },
            { metric: "14.2 GB / 256 GB", label: "ECC DDR5 Used", sub: "Zero uncorrectable ECC" },
            { metric: "9.4 Gbps / 10 GbE", label: "SFP28 Throughput", sub: "Rx 0 drop · Tx 0 drop" },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-[#091009] border border-[#33FF66]/30 space-y-1">
              <span className="text-[10px] text-[#33FF66]/60 uppercase tracking-widest block font-bold">
                {item.label}
              </span>
              <div className="text-xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-[#33FF66]/70">{item.sub}</div>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#33FF66]/20 pt-4 flex flex-wrap justify-between text-[11px] text-[#33FF66]/50">
          <span>SERIAL BAUD: 115200 8N1</span>
          <span>SSH KEY: ED25519 VERIFIED</span>
        </footer>
      </div>
    </div>
  );
};
