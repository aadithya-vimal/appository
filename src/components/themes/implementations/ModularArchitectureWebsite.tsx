"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Layers, ShieldCheck, Compass } from "lucide-react";

export const ModularArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EAE8E3] text-[#1E293B] font-mono selection:bg-[#EA580C] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#EA580C] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-slate-900 transition-all shadow-md"
        >
          ← APPOSITORY // NAKAGIN-MODULE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#1E293B] rounded-3xl bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#1E293B]">
          <div className="flex justify-between items-center text-xs text-[#EA580C] uppercase tracking-[0.3em] font-black border-b-2 border-slate-200 pb-3">
            <span>KISHO KUROKAWA METABOLISM // NAKAGIN CAPSULE TOWER</span>
            <span>TOKYO 1972 // 140 REMOVABLE CAPSULES</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#1E293B] leading-none">
            Plug-In Capsule<br /><span className="text-[#EA580C]">Architecture</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Factory-assembled individual living modules bolted to twin central concrete utility shafts with only 4 high-tension bolts per capsule, designed for periodic replacement.
          </p>
        </header>

        {/* Modular Capsule Specifications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "2.5 × 4.0 × 2.5M", label: "Capsule Dimensions", sub: "Galvanized Steel Truss" },
            { metric: "4 BOLTS", label: "Structural Anchor", sub: "High-Tension Steel" },
            { metric: "3 HOURS", label: "Installation Time", sub: "Tower Crane Hoisted" },
            { metric: "1.3M PORTHOLE", label: "Round Window", sub: "Integrated Blind" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border-2 border-[#1E293B] space-y-1 shadow-sm">
              <span className="text-[10px] text-[#EA580C] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-[#1E293B]">{item.metric}</div>
              <div className="text-[10px] text-neutral-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Metabolism Structural Anatomy */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Permanent Core vs. Mobile Pod",
              desc: "Two rigid slip-formed concrete towers carrying elevators, staircases, and main utility risers that outlive the replaceable pods.",
            },
            {
              title: "Integrated Unit Bath Pod",
              desc: "Molded FRP fiberglass bathroom module fabricated off-site with all fixtures pre-plumbed and crane-lifted into place as a single unit.",
            },
            {
              title: "Pre-Wired Avionics Console",
              desc: "Built-in reel-to-reel audio tape deck, color television, telephone handset, and rotary bedside alarm clock embedded into the headboard.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border-2 border-[#1E293B] space-y-2 shadow-md">
              <h3 className="text-base font-black text-[#1E293B] uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#1E293B] pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>METABOLIST ARCHITECTURE MANIFESTO 1960</span>
          <span>SOCIETY AND ARCHITECTURE AS AN ORGANIC LIVING PROCESS</span>
        </footer>
      </div>
    </div>
  );
};
