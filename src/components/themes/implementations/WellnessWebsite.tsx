"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Heart, Sparkles, Sun } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const WellnessWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F7F9F8] text-[#1E2E25] font-sans selection:bg-[#3D6B52] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="wellness" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#D2E0D8] rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#3D6B52] uppercase tracking-widest font-bold border-b border-[#E8EFEA] pb-3">
            <span>HOLISTIC RECOVERY // CELLULAR LONGEVITY LAB</span>
            <span className="text-[#5A876E]">RECOVERY SCORE: 94% OPTIMAL</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-light tracking-tight text-[#1E2E25]">
            Vitality &amp; Restoration
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Full-spectrum infrared saunas, contrast cold plunge hydrotherapy at 3°C, heart rate variability (HRV) optimization, and adaptogenic botanical infusions.
          </p>
        </header>

        {/* Biomarkers and Recovery Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "84 MS", label: "Heart Rate Var", sub: "Parasympathetic Tone" },
            { metric: "3°C COLD", label: "Cold Plunge Tub", sub: "Dopamine +250%" },
            { metric: "75°C HEAT", label: "Infrared Sauna", sub: "Heat Shock Proteins" },
            { metric: "92% SLEEP", label: "Deep Rest Score", sub: "Circadian Synced" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-white border border-[#D2E0D8] space-y-1 shadow-sm">
              <span className="text-[10px] text-[#3D6B52] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-bold text-[#1E2E25]">{item.metric}</div>
              <div className="text-[10px] text-neutral-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Wellness Modalities */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              modality: "CONTRAST HYDROTHERAPY",
              title: "Heat & Cold Shock Cycle",
              desc: "15 minutes in Finnish dry cedar heat followed by 3 minutes in ice water, boosting vascular elasticity and nitric oxide release.",
            },
            {
              modality: "RED LIGHT PHOTOTHERAPY",
              title: "660nm & 850nm Near-Infrared",
              desc: "Stimulating cytochrome c oxidase in mitochondrial membranes to optimize cellular ATP production and collagen synthesis.",
            },
            {
              modality: "ADAPTOGENIC APOTHECARY",
              title: "Reishi & Ashwagandha Elixir",
              desc: "Organic dual-extracted fungal beta-glucans balancing adrenal cortisol response after intense physical training.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-[#D2E0D8] space-y-2 shadow-sm">
              <span className="text-[10px] font-mono text-[#3D6B52] uppercase tracking-wider block font-bold">
                {item.modality}
              </span>
              <h3 className="text-lg font-bold text-[#1E2E25]">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="wellness" footerNote={"OPTIMIZING HUMAN BIO-RESILIENCE EVIDENCE-BASED LONGEVITY PROTOCOLS"} />
    </div>
  );
};
