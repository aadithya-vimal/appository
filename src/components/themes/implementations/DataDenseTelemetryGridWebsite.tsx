'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Terminal, LayoutGrid, Cpu, HardDrive, Network, ShieldCheck, Activity, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MetricCell {
  tag: string;
  val: string;
  unit: string;
  delta: string;
  isWarn?: boolean;
}

const CELLS: MetricCell[] = [
  { tag: 'SYS_CPU_CORE_00', val: '94.2', unit: '%', delta: '+1.2%', isWarn: true },
  { tag: 'SYS_CPU_CORE_01', val: '42.8', unit: '%', delta: '-0.8%' },
  { tag: 'SYS_MEM_PAGE_FAULT', val: '184', unit: 'pg/s', delta: 'Nominal' },
  { tag: 'NET_RX_DROPS_ETH0', val: '0', unit: 'pkt', delta: 'Clean' },
  { tag: 'IO_NVME0N1_WR_LAT', val: '42.1', unit: 'µs', delta: '-1.4µs' },
  { tag: 'TLS_HANDSHAKE_P99', val: '1.24', unit: 'ms', delta: '+0.02ms' },
  { tag: 'IPC_SOCKET_BUFFER', val: '88.4', unit: '%', delta: '+4.2%', isWarn: true },
  { tag: 'GPU_VRAM_ALLOC_0', val: '22.8', unit: 'GB', delta: '95% Cap' },
];

export const DataDenseTelemetryGridWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#040608] text-slate-300 font-mono selection:bg-emerald-500 selection:text-black text-[11px] leading-tight overflow-x-clip">
      <ThemeNavbar slug="data-dense" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#080B10] border-b border-slate-800 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20"
            >
              <ArrowLeft size={11} /> ESC
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-xs">HYPERDENSE TELEMETRY MATRIX</span>
              <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded">NODE: srv-edge-094.fra</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-emerald-400">POLL: 50ms</span>
            <span className="text-white font-bold bg-emerald-950 px-2 py-0.5 border border-emerald-500/30">L1 HARDWARE LOCK</span>
          </div>
        </div>
      </header>

      {/* Main High-Density Matrix Grid */}
      <main className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Metric Grid Tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {CELLS.map(c => (
            <div
              key={c.tag}
              className={`p-2.5 rounded border flex flex-col justify-between min-h-[85px] ${
                c.isWarn ? 'bg-amber-950/20 border-amber-600/50' : 'bg-[#080C12] border-slate-800'
              }`}
            >
              <span className="text-[9px] text-slate-500 truncate block">{c.tag}</span>
              <div className="my-1">
                <span className={`text-base font-bold ${c.isWarn ? 'text-amber-400' : 'text-white'}`}>
                  {c.val}
                </span>
                <span className="text-[10px] text-slate-400 ml-0.5">{c.unit}</span>
              </div>
              <span className={`text-[9px] font-bold ${c.isWarn ? 'text-amber-400' : 'text-emerald-400'}`}>
                {c.delta}
              </span>
            </div>
          ))}
        </div>

        {/* Live Raw Kernel Ring Buffer Stream */}
        <section className="bg-[#06090E] p-4 rounded border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-[10px] border-b border-slate-800 pb-1.5">
            <span className="font-bold text-white flex items-center gap-1.5">
              <Terminal size={12} className="text-emerald-400" /> KERNEL RING BUFFER TAIL [/dev/kmsg]
            </span>
            <span>Buffered: 4,096 lines</span>
          </div>

          <div className="space-y-1 font-mono text-[10px] text-slate-400 pt-1">
            <p><span className="text-slate-600">[0.000142]</span> <span className="text-cyan-400">eBPF</span>: attach socket filter to eth0 cgroup_skb/ingress (fd: 14)</p>
            <p><span className="text-slate-600">[0.000189]</span> <span className="text-emerald-400">NVMe</span>: async submission queue #4 ring head advanced 128 blocks</p>
            <p><span className="text-slate-600">[0.000214]</span> <span className="text-amber-400">IPC</span>: shared memory segment 0x882fa locked into physical RAM</p>
            <p><span className="text-slate-600">[0.000288]</span> <span className="text-slate-300">CORE</span>: hardware interrupt vector 0x22 routed to isolated core 7</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="data-dense" footerNote={"HyperDense Real-Time System Matrix • Theme: Data Dense"} />
    </div>
  );
};
