"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Terminal, AlertTriangle, ShieldAlert, Sparkles } from "lucide-react";

export const HexDumpCorruptedFileWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#03060D] text-[#EDE9FE] font-mono selection:bg-[#EF4444] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#EF4444] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_#EF4444]"
        >
          ← APPOSITORY // HEX-CORRUPT-DUMP
        </a>
      )}

      {/* Hex editor file corruption container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#EF4444] bg-[#0A0E1A] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(239,68,68,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#EF4444] uppercase tracking-[0.3em] font-black border-b border-red-950 pb-3">
            <span>HEX EDITOR v4.2 // CORRUPTED BINARY IMAGE PAYLOAD</span>
            <span className="text-yellow-400">CRC32 CHECKSUM MISMATCH // BAD_HEADER</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            0xDEADBEEF &amp;<br /><span className="text-[#EF4444]">Corrupted Bytes</span>
          </h1>

          <p className="text-xs sm:text-sm text-red-200/80 max-w-xl leading-relaxed font-sans font-light">
            Magic file signatures wiped by disk sector degradation, byte-level parity corruption overwriting intact ELF headers, and garbled ASCII representations cascading through memory blocks.
          </p>
        </header>

        {/* Live Hex Dump Window */}
        <div className="p-6 bg-[#060A14] border-2 border-red-950 rounded-2xl space-y-3 font-mono text-xs overflow-x-auto">
          <div className="flex justify-between text-neutral-500 border-b border-neutral-800 pb-2 text-[10px] uppercase">
            <span>OFFSET</span>
            <span>00 01 02 03 04 05 06 07  08 09 0A 0B 0C 0D 0E 0F</span>
            <span>ASCII DUMP</span>
          </div>

          {[
            { off: "00000000", hex: "7F 45 4C 46 02 01 01 00  00 00 00 00 00 00 00 00", ascii: ".ELF............", ok: true },
            { off: "00000010", hex: "03 00 3E 00 01 00 00 00  70 10 00 00 00 00 00 00", ascii: "..>.....p.......", ok: true },
            { off: "00000020", hex: "DE AD BE EF FF FF FF FF  00 CA FE BA BE 00 00 00", ascii: "........CAFEBABE", ok: false },
            { off: "00000030", hex: "43 4F 52 52 55 50 54 45  44 5F 53 45 43 54 4F 52", ascii: "CORRUPTED_SECTOR", ok: false },
          ].map((row, i) => (
            <div key={i} className={`flex justify-between items-center py-1 ${row.ok ? "text-emerald-400" : "text-red-400 font-bold bg-red-950/20 px-2 rounded"}`}>
              <span className="text-cyan-400">{row.off}</span>
              <span className="tracking-wider">{row.hex}</span>
              <span className="text-neutral-300 font-mono">[{row.ascii}]</span>
            </div>
          ))}
        </div>

        {/* Corruption Categories */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              type: "MAGIC SIGNATURE DECAY",
              desc: "First 4 bytes of the binary file corrupted from standard 0x89PNG header into unparseable null sectors.",
            },
            {
              type: "BIT-FLIP CASCADE",
              desc: "A single flipped parity bit inside Huffman compression tables corrupting every subsequent downstream scanline.",
            },
            {
              type: "FILE SYSTEM ORPHAN INODE",
              desc: "Ext4 filesystem metadata corruption severing hard-link pointers to raw storage disk blocks.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0A0E1A] border border-red-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.type}</h3>
              <p className="text-xs text-red-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-red-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-red-500/50 uppercase tracking-widest font-bold">
          <span>FATAL DISK I/O ERROR ON SECTOR 492019 // ECC CORRECTION FAILED</span>
          <span>BINARY DATA INTEGRITY COMPROMISED</span>
        </footer>
      </div>
    </div>
  );
};
