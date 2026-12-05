"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Zap, Heart, Eye, Cpu, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const TranshumanistWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#081018] text-[#D8EDF8] font-mono selection:bg-[#00F2FE] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="transhumanist" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-cyan-500/30 rounded-3xl bg-[#0D1926] p-8 space-y-4 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#00F2FE] uppercase tracking-widest font-black border-b border-cyan-500/20 pb-3">
            <span>SARIF BIOMEDICAL AUGMENTATION // CYBERNETIC CHASSIS</span>
            <span className="text-emerald-400">NEURAL BUS: SYNC 99.8%</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Human Augmentation
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Carbon-nanotube artificial musculature, retinal augmented reality projections, subcutaneous neural thread lace, and cybernetic metabolic bio-monitors.
          </p>
        </header>

        {/* Biometric & Cyberware Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "14.2× BASE", label: "Myoelectric Torque", sub: "Carbon Muscle Fibers" },
            { metric: "480 FPS / 16K", label: "Retinal HUD Render", sub: "IR / UV Multispectral" },
            { metric: "1,024 THREADS", label: "Cortical Lace Probe", sub: "Biocompatible Platinum" },
            { metric: "0.02 MS", label: "Reflex Reaction Time", sub: "Synthetic Motor Axons" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0D1926] border border-cyan-500/20 space-y-1">
              <span className="text-[10px] text-[#00F2FE] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Implant subsystems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Subdermal Armor Lattice",
              desc: "Graphene-silicate shear-thickening fluid matrix hardening instantaneously under ballistic or blunt kinetic trauma.",
            },
            {
              title: "Cellular Telomere Repair",
              desc: "Engineered CRISPR nanorobots perpetually maintaining chromosomal telomere length for indefinite biological cellular viability.",
            },
            {
              title: "Direct Brain-Computer Link",
              desc: "Zero-latency bi-directional cortical interface translating motor cortex intent directly into external machine command signals.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0D1926] border border-cyan-500/20 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="transhumanist" footerNote={"HUMAN PROGRESSION DIRECTIVE: LEVEL 4 EMBED REJECTION RATE: 0.00% WITH IMMUNOMODULATOR"} />
    </div>
  );
};
