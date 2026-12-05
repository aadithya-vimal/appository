"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Compass, Activity, Layers } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const StructuralWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0D0F14] text-[#DCE4EE] font-mono selection:bg-[#2563EB] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="structural" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-slate-700 bg-[#161B24] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#60A5FA] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>FINITE ELEMENT ANALYSIS // TENSION CABLE SPACE TRUSS</span>
            <span className="text-emerald-400">SAFETY FACTOR: 2.85 (PASSED)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Tensile Cable &amp;<br /><span className="text-[#60A5FA]">Space Truss</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Frei Otto minimal surface soap film form-finding, pin-jointed octet space frames, prestressed high-tensile steel guy cables, and Von Mises yield stress vectors.
          </p>
        </header>

        {/* Structural Load Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "14,200 KN", label: "Peak Tensile Force", sub: "Grade 250 Steel Cable" },
            { metric: "248 MPA", label: "Von Mises Stress", sub: "Yield Limit: 450 MPa" },
            { metric: "38 MM", label: "Center Deflection", sub: "Span: 120M Bridge" },
            { metric: "OCTET TRUSS", label: "Space Frame Form", sub: "Fuller Geodesic Web" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#161B24] border border-slate-700 space-y-1">
              <span className="text-[10px] text-[#60A5FA] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Engineering System Details */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Turnbuckle Pre-Tensioning",
              desc: "Hydraulic jacks tensioning stainless steel wire ropes to eliminate thermal slack and lock diagonal wind bracing.",
            },
            {
              title: "Spherical Cast Steel Nodes",
              desc: "Mero-style solid forged steel node balls with CNC-tapped multi-axis threaded holes receiving tubular struts from 18 directions.",
            },
            {
              title: "Seismic Elastomeric Isolators",
              desc: "Lead-rubber bearings beneath foundation plinths dissipating 85% of lateral earthquake ground displacement energy.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#161B24] border border-slate-700 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="structural" footerNote={"CIVIL STRUCTURAL ENGINEERING CAD SPECIFICATION COMPLIANCE: EUROCODE 3 & AISC 360-16"} />
    </div>
  );
};
