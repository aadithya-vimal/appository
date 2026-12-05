"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertTriangle, Hammer, Shield, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const IndustrialExpandedMetalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#11141A] text-[#E2E8F0] font-mono selection:bg-[#EAB308] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="industrial-metal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Diamond treadplate industrial texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-slate-600 bg-[#1A1F29] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#EAB308] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>HEAVY INFRASTRUCTURE FABRICATION // DIAMOND PATTERN TREADPLATE</span>
            <span className="text-white">HOT-DIP GALVANIZED ZINC SPANGLE</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Expanded Mesh &amp;<br /><span className="text-[#EAB308]">Diamond Plate</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Solid carbon steel slit and stretched simultaneously into rigid diamond mesh catwalks, 5-bar slip-resistant aluminum floor plates, and Caterpillar yellow protective machinery enclosures.
          </p>
        </header>

        {/* Industrial Grating Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "3/4\" #9", label: "Expanded Mesh Gauge", sub: "Standard Raised Carbon" },
            { metric: "450 LBS/FT²", label: "Uniform Floor Load", sub: "Safe Pedestrian Span" },
            { metric: "ASTM A123", label: "Galvanized Spec", sub: "Hot-Dip Zinc Protective Bath" },
            { metric: "100% TRACTION", label: "Diamond Tread Grip", sub: "Oil & Ice Slip Resistance" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#1A1F29] border-2 border-slate-600 space-y-1">
              <span className="text-[10px] text-[#EAB308] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Heavy Industry Use Cases */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "CHEMICAL REFINERY CATWALKS",
              desc: "Open diamond expanded mesh allowing rainwater, snow, and chemical process spills to drain freely without ponding.",
            },
            {
              system: "EARTHMOVER OPERATOR PLATFORMS",
              desc: "Heavy 5-bar aluminum treadplate welded to excavator chassis fenders to ensure sure footing in deep construction mud.",
            },
            {
              system: "CRANE CAB BALLISTIC GUARDS",
              desc: "Heavy flattened expanded metal protecting glass windshields against falling rock rubble and industrial debris.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#1A1F29] border border-slate-700 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.system}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="industrial-metal" footerNote={"NATIONAL ASSOCIATION OF ARCHITECTURAL METAL MANUFACTURERS (NAAMM) HEAVY DUTY INDUSTRIAL SPECIFICATION GRATING"} />
    </div>
  );
};
