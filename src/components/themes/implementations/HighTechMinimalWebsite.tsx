"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Cpu, Activity, Zap, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface HighTechMinimalWebsiteProps {
  isStandalone?: boolean;
}

export const HighTechMinimalWebsite: React.FC<HighTechMinimalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080C10] text-[#D0E4F4] font-mono selection:bg-[#0EA5E9] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="high-tech-minimal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0EA5E910_1px,transparent_1px),linear-gradient(to_bottom,#0EA5E910_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-[#0D1520] border border-[#0EA5E930] space-y-4">
          <div className="flex justify-between text-[10px] text-[#0EA5E9]/70 border-b border-[#0EA5E920] pb-2">
            <span>PRECISION INTERFACE SYSTEM</span><span>KERNEL 4.19 LTS</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            High-Tech Minimal
          </h1>
          <p className="text-xs sm:text-sm text-[#7FAACC] max-w-xl leading-relaxed">
            Zero decorative fat. Every pixel serving informational density. Silicon-board trace aesthetics, monochrome instrument panels, and engineering-grade typography.
          </p>
        </header>

        <div className={`grid gap-3 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { label: "SIGNAL/NOISE", val: "99.8%", desc: "Informational efficiency ratio across entire interface surface area." },
            { label: "RENDER LATENCY", val: "< 4ms", desc: "Deterministic frame budget maintained across all interaction states." },
            { label: "GRID MODULUS", val: "8px BASE", desc: "Strict 8-point harmonic spatial system governing every dimension." }
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0D1520] border border-[#0EA5E920] space-y-1">
              <span className="text-[10px] text-[#0EA5E9] font-bold">{item.label}</span>
              <div className="text-2xl font-black text-white">{item.val}</div>
              <p className="text-xs text-[#7FAACC] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="high-tech-minimal" />
    </div>
  );
};
