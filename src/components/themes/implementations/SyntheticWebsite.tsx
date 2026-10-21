"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Dna, Shield, Cpu, Activity } from "lucide-react";

export const SyntheticWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F6F9] text-[#1E293B] font-mono selection:bg-[#0D9488] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#0D9488] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-teal-700 transition-all shadow-sm"
        >
          ← APPOSITORY // SYNTH-BIO
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-slate-300 rounded-3xl bg-white p-8 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-[10px] text-teal-700 uppercase tracking-widest font-bold border-b border-slate-100 pb-3">
            <span>SYNTHETIC ORGANISM GENOME ARCHIVE // MODEL NX-7</span>
            <span>CHASSIS SER: TYRELL-8042-SYNTH</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-bold uppercase tracking-tight text-[#0F172A]">
            Synthetic Biology
          </h1>

          <p className="text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
            De novo artificial base-pair genetic coding, lab-grown micro-vascular silicone dermis, synthetic hemoglobin oxygen carriers, and neural synthetic memory engrams.
          </p>
        </header>

        {/* Genome & Bio Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "6 BASE PAIRS", label: "Synthetic DNA", sub: "A-T, G-C, X-Y Bases" },
            { metric: "100% OXYGEN", label: "Perfluorocarbon Blood", sub: "Triple Hemoglobin Sat" },
            { metric: "480 G/L", label: "Silicone Dermis", sub: "Self-Healing Polymer" },
            { metric: "3.8 BILLION", label: "Synthetic Codons", sub: "Unnatural Amino Acids" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-1">
              <span className="text-[10px] text-teal-700 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-bold text-[#0F172A]">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Artificial Biology Systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Artificial Ribosome Assembly",
              desc: "Engineered molecular ribosome machines polymerizing synthetic peptidomimetics without natural genetic codon restrictions.",
            },
            {
              title: "Self-Repairing Epicuticle",
              desc: "Micro-capsules embedded in synthetic epidermis releasing cyanoacrylate polymer precursors upon mechanical breach.",
            },
            {
              title: "Synthetic Myoglobin Reservoir",
              desc: "Engineered muscle protein reservoirs storing enough dissolved oxygen for 45 minutes of anaerobic exertion.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
              <h3 className="text-base font-bold text-[#0F172A] uppercase">{card.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-200 pt-4 flex flex-wrap justify-between text-xs text-slate-400 uppercase tracking-widest">
          <span>CLEANROOM BIO-SAFETY LEVEL: BSL-4</span>
          <span>ETHICAL OVERSIGHT PROTOCOL: SIGNED</span>
        </footer>
      </div>
    </div>
  );
};
