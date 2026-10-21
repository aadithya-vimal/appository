"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertOctagon, Terminal, ShieldAlert, RotateCcw } from "lucide-react";

export const KernelPanicErrorStateWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0000AA] text-[#FFFFFF] font-mono selection:bg-[#FFFFFF] selection:text-[#0000AA] overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-white text-[#0000AA] text-[10px] uppercase tracking-[0.2em] font-black hover:bg-neutral-200 transition-all shadow-md"
        >
          ← APPOSITORY // KERNEL-PANIC-BSOD
        </a>
      )}

      {/* Classic BSOD / Kernel panic console */}
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="p-4 bg-white text-[#0000AA] inline-block font-black text-xs uppercase tracking-widest">
          *** STOP: 0x00000050 (PAGE_FAULT_IN_NONPAGED_AREA) ***
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight leading-tight">
            A problem has been detected and the system has been halted.
          </h1>

          <p className="text-xs sm:text-sm text-neutral-200 max-w-2xl leading-relaxed font-sans">
            If this is the first time you've seen this stop error screen, restart your computer. If this screen appears again, follow these steps: Check to make sure any new hardware or software is properly installed.
          </p>
        </div>

        {/* Technical Register Stack Trace */}
        <div className="p-6 bg-[#000088] border-2 border-white/60 space-y-2 text-xs">
          <div className="text-cyan-300 font-bold uppercase border-b border-white/40 pb-2">
            TECHNICAL INFORMATION &amp; CPU REGISTERS:
          </div>
          <div className="space-y-1 text-[11px] text-neutral-100 font-mono">
            <div>*** KERNEL PANIC: Fatal Exception in Interrupt Handler (CPU 0)</div>
            <div>*** RIP: 0010:kmem_cache_alloc+0x14/0x1f0</div>
            <div>*** RSP: 0018:ffffc90000003e80 EFLAGS: 00010046</div>
            <div>*** RAX: 0000000000000000 RBX: ffff888100048000 RCX: 0000000000000000</div>
            <div>*** RDX: 0000000000000001 RSI: 0000000000000cc0 RDI: ffff888100048000</div>
            <div>*** CR0: 0000000080050033 CR2: 0000000000000000 CR3: 000000000200a000</div>
          </div>
        </div>

        {/* Memory Dump Progress */}
        <div className="space-y-2 text-xs">
          <div>Physical memory dump complete.</div>
          <div className="text-cyan-300">Contact your system administrator or technical support group for further assistance.</div>
        </div>

        <footer className="border-t border-white/40 pt-6 flex flex-wrap justify-between text-xs text-neutral-300 uppercase tracking-widest font-bold">
          <span>SYSTEM HALTED // POWER CYCLE REQUIRED</span>
          <span>MEMORY DUMP LOG: /VAR/LOG/CORE.4920</span>
        </footer>
      </div>
    </div>
  );
};
