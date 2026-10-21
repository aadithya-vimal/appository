"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { HardDrive, Sparkles, Compass, Clock, ShieldAlert } from "lucide-react";

export const BitRotDigitalDecayWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#06070B] text-[#E2E8F0] font-mono selection:bg-[#D97706] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#D97706] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // BIT-ROT-ARCHIVE
        </a>
      )}

      {/* Bit rot digital decay archive container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#D97706] bg-[#0F1018] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs text-[#D97706] uppercase tracking-[0.3em] font-black border-b border-amber-950 pb-3">
            <span>DIGITAL ARCHIVAL PRESERVATION // 50-YEAR MAGNETIC TAPE OXIDE DECAY</span>
            <span className="text-neutral-400">SILENT DATA CORRUPTION // BIT ROT</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Silent Bit Rot &amp;<br /><span className="text-[#D97706]">Oxide Decay</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
            Cosmic ray single-event upsets silently flipping bits in unscrubbed storage arrays, magnetic tape binder sticky-shed hydrolysis, optical disc dye fading, and the ephemeral mortality of digital memory.
          </p>
        </header>

        {/* Media Longevity Halflife */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "10–30 YRS", label: "Magnetic LTO Tape", sub: "Sticky-Shed Polyurethane Decay" },
            { metric: "5–10 YRS", label: "Flash NAND SSD", sub: "Floating Gate Charge Leakage" },
            { metric: "2–5 YRS", label: "Burned CD-R", sub: "Cyanine Dye Photo-Degradation" },
            { metric: "PARITY ERR", label: "Silent Bit Flipping", sub: "Undetected by File Systems" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0F1018] border border-amber-950 space-y-1">
              <span className="text-[10px] text-[#D97706] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-base sm:text-lg font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-500 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Archival Decay Processes */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              process: "STICKY-SHED HYDROLYSIS",
              desc: "Atmospheric moisture breaking down magnetic tape urethane binders into sticky residue that tears ferric oxide off the tape backing.",
            },
            {
              process: "FLOATING GATE CHARGE LOSS",
              desc: "Quantum tunneling allowing trapped electrons in unpowered SSD flash cells to leak away, turning logical 1s into 0s.",
            },
            {
              process: "ZFS DATA INTEGRITY SCRUBBING",
              desc: "Proactively reading every single data block against cryptographic SHA-256 checksums to heal decaying bits using parity mirrors.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0F1018] border border-amber-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.process}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-amber-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>LIBRARY OF CONGRESS LONG-TERM DIGITAL STEWARDSHIP ARCHIVE</span>
          <span>DATA DOES NOT EXIST UNLESS IT EXISTS IN THREE SEPARATE PLACES</span>
        </footer>
      </div>
    </div>
  );
};
