"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { ShieldCheck, Activity, Wind, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CleanWhiteHygieneWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#0F172A] font-mono selection:bg-[#0284C7] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="clean-white" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-200 bg-[#F8FAFC] p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs text-[#0284C7] uppercase tracking-[0.3em] font-black border-b border-slate-200 pb-3">
            <span>SEMICONDUCTOR FABRICATION // ISO 14644-1 CLASS 1 CLEANROOM</span>
            <span className="text-emerald-600">PARTICULATE COUNT: 0 PARTICLES/M³</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-[#0F172A] leading-none">
            Laminar Flow &amp;<br /><span className="text-[#0284C7]">HEPA Sterile</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed font-sans font-light">
            Continuous vertical laminar airflow flushing micron-level airborne dust, seamless coved vinyl cleanroom floors, electropolished 316L stainless steel, and pristine antiseptic clarity.
          </p>
        </header>

        {/* Cleanroom Environmental Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "0.1 MICRON", label: "ULPA Filter Cutoff", sub: "99.9995% Efficiency" },
            { metric: "+25 PA", label: "Positive Air Pressure", sub: "Outflow Ingress Block" },
            { metric: "20.0°C", label: "Constant Climate", sub: "Tolerance ± 0.1°C" },
            { metric: "45% RH", label: "Relative Humidity", sub: "Anti-Static Discharge" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-white border border-slate-200 space-y-1 shadow-sm">
              <span className="text-[10px] text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-[#0F172A]">{item.metric}</div>
              <div className="text-[10px] text-slate-500 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Cleanroom Protocols */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              protocol: "AIR SHOWER DECONTAMINATION",
              desc: "High-velocity filtered air jets sweeping personnel for 30 seconds inside interlocked transition airlocks before gowning.",
            },
            {
              protocol: "ELECTROPOLISHED 316L STEEL",
              desc: "Passivated stainless steel surfaces with microscopic Ra roughness below 0.4 microns, preventing bacterial biofilms.",
            },
            {
              protocol: "COVED SEAMLESS EPOXY FLOOR",
              desc: "Zero right-angle baseboard corners where microscopic dust could settle, swept clean by downward laminar airflow.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-white border border-slate-200 space-y-2 shadow-sm">
              <h3 className="text-xs font-bold text-[#0284C7] uppercase">{card.protocol}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="clean-white" footerNote={"TSMC 2-NANOMETER LITHOGRAPHY ENVIRONMENTAL PROTOCOL AUTOCLAVE STERILIZATION CYCLE COMPLETE"} />
    </div>
  );
};
