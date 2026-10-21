"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface CyberMinimal2WebsiteProps {
  isStandalone?: boolean;
}

const railStats = [
  { label: "SUBNET", value: "ARCHITECTURE v4.8" },
  { label: "INTERFACE", value: "TUN0" },
  { label: "BANDWIDTH", value: "100 GBPS" },
  { label: "MTU", value: "9000 JUMBO" },
  { label: "CIPHER", value: "XCHACHA20" },
  { label: "PEERS", value: "24 ACTIVE" },
];

const meters = [92, 47, 78, 61, 99, 33, 84, 55, 70, 88];

const telemetry = [
  { id: "0xA1", unit: "ZERO-COPY I/O", name: "eBPF Packet Ring", detail: "Kernel bypass routing packets straight to userland memory buffers.", rate: "4.2 GB/s" },
  { id: "0xB7", unit: "REGISTER TRACE", name: "AVX-512 Vectors", detail: "512-bit SIMD matrix calculations running concurrent payload hashes.", rate: "98.7%" },
  { id: "0xC3", unit: "CLOCK JITTER", name: "< 2 Nanoseconds", detail: "Atomic clock synchronized PTP timestamps across global peer nodes.", rate: "1.6 ns" },
  { id: "0xD9", unit: "RING BUFFER", name: "2^20 Slot Queue", detail: "Lock-free SPSC circular queue drained at line rate with zero drops.", rate: "0 drops" },
];

const packetLog = [
  "[00:00:01] tun0 up · mtu 9000 · offload tso/gso on",
  "[00:00:04] peer 10.0.4.17 handshake rtt 0.8ms",
  "[00:00:09] bpf prog attached · map sockhash ok",
  "[00:00:12] stream 0x5F2A authenticated · xchacha20",
  "[00:00:18] vector hash batch 512 lanes committed",
];

export const CyberMinimal2Website: React.FC<CyberMinimal2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-black text-[#00E5FF] font-mono selection:bg-[#00E5FF] selection:text-black overflow-x-hidden text-left">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-black text-[#00E5FF] border border-[#00E5FF] text-xs font-bold uppercase tracking-wider hover:bg-[#00E5FF] hover:text-black transition-all shadow-[0_0_12px_#00E5FF]"
        >
          ← APPOSITORY // CYBER-MIN-II
        </a>
      )}

      <div className={`flex min-h-screen ${isMobileView ? "flex-col" : "flex-row"}`}>
        <aside
          className={`${isMobileView ? "w-full border-b pt-16" : "w-60 border-r fixed top-0 left-0 h-screen pt-16"} border-[#00E5FF]/30 bg-[#050B14] px-4 pb-4 space-y-5 overflow-y-auto`}
        >
          <div className="text-[10px] text-sky-400 font-bold uppercase tracking-widest border-b border-[#00E5FF]/30 pb-2">
            STATUS RAIL
          </div>
          <div className="space-y-2.5">
            {railStats.map((s) => (
              <div key={s.label} className="flex justify-between text-[10px] uppercase">
                <span className="text-sky-400/80">{s.label}</span>
                <span className="text-white font-bold">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5 pt-2 border-t border-[#00E5FF]/20">
            {meters.map((m, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-[9px] text-sky-400/60 w-6">{String(i).padStart(2, "0")}</span>
                <div className="flex-1 h-1.5 bg-black border border-[#00E5FF]/20">
                  <div className="h-full bg-[#00E5FF]/70" style={{ width: `${m}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="text-[9px] text-sky-400/50 uppercase pt-2 border-t border-[#00E5FF]/20 leading-relaxed">
            SESSION 7F3A-91BC
            <br />
            UPTIME 214D 06:12
          </div>
        </aside>

        <main className={`${isMobileView ? "w-full p-4" : "w-full ml-60 p-10"} space-y-8`}>
          <header className="border border-[#00E5FF]/40 bg-[#050B14] p-8 space-y-4 shadow-[0_0_25px_rgba(0,229,255,0.15)]">
            <div className="text-xs text-[#00E5FF]/70 border-b border-[#00E5FF]/30 pb-2">
              TELEMETRY CORE // MEMORY-MAPPED I/O REGISTERS
            </div>
            <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
              Vector Stream Zero
            </h1>
            <p className="text-xs sm:text-sm text-sky-200/80 max-w-xl leading-relaxed">
              Ultra-pure monospaced layout: high-density raw network packet telemetry, memory-mapped I/O registers, and zero visual friction.
            </p>
          </header>

          <section className="border border-[#00E5FF]/30 bg-black">
            <div className="grid grid-cols-[auto_1fr_auto_auto] gap-x-4 px-4 py-2 text-[10px] uppercase text-sky-400 border-b border-[#00E5FF]/30">
              <span>ADR</span>
              <span>UNIT</span>
              <span>VALUE</span>
              <span className="text-right">RATE</span>
            </div>
            {telemetry.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-[auto_1fr_auto_auto] gap-x-4 px-4 py-3 border-b border-[#00E5FF]/10 last:border-b-0 hover:bg-[#00E5FF]/5"
              >
                <span className="text-sky-400/70 text-xs">{row.id}</span>
                <div className="min-w-0">
                  <div className="text-white font-bold text-xs uppercase">{row.name}</div>
                  <div className="text-[10px] text-[#00E5FF]/60 uppercase">{row.unit}</div>
                  <p className="text-[11px] text-sky-200/70 mt-1 leading-relaxed">{row.detail}</p>
                </div>
                <span className="text-[#00E5FF] text-xs font-bold self-start whitespace-nowrap">{row.rate}</span>
                <span className="text-[9px] text-[#00E5FF]/40 self-start">●</span>
              </div>
            ))}
          </section>

          <section className="border border-[#00E5FF]/30 bg-[#050B14] p-4 space-y-1">
            <div className="text-[10px] uppercase text-sky-400 border-b border-[#00E5FF]/20 pb-2 mb-2">
              PACKET LOG // TAIL -F /VAR/LOG/TUN0
            </div>
            {packetLog.map((line, i) => (
              <p key={i} className="text-[11px] text-sky-200/70">
                <span className="text-[#00E5FF]/40 mr-2">$</span>
                {line}
              </p>
            ))}
          </section>

          <footer className="border-t border-[#00E5FF]/20 pt-4 flex flex-wrap justify-between text-[10px] text-sky-400/60 uppercase tracking-widest">
            <span>VECTOR STREAM ZERO · RAW TELEMETRY ONLY</span>
            <span>NO DECORATIVE BLOOM DETECTED</span>
          </footer>
        </main>
      </div>
    </div>
  );
};
