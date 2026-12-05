"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CheckCircle, ArrowRight, Zap, Globe } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ContemporaryMinimalWebsiteProps {
  isStandalone?: boolean;
}

export const ContemporaryMinimalWebsite: React.FC<ContemporaryMinimalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAFA] text-[#111111] font-sans selection:bg-[#111111] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="contemporary-minimal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-6">
          <span className="text-xs font-mono text-neutral-400 uppercase tracking-[0.4em] block">
            CONTEMPORARY DESIGN PRACTICE · 2026
          </span>
          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-black">
            Refined Restraint
          </h1>
          <p className="text-sm text-neutral-500 max-w-lg leading-relaxed">
            Contemporary minimalism goes beyond removal — it's the precise calibration of exactly what must remain.
          </p>
          <div className="flex gap-4 items-center">
            <button className="px-6 py-3 bg-black text-white text-sm font-medium tracking-wider hover:bg-neutral-800 transition-colors">
              VIEW WORK
            </button>
            <button className="px-6 py-3 text-black text-sm font-medium tracking-wider border border-black hover:bg-black hover:text-white transition-colors">
              ABOUT
            </button>
          </div>
        </header>

        <div className="border-t border-neutral-100 pt-12">
          <div className={`grid gap-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            {[
              { num: "01", title: "Deliberate Absence", desc: "Every removed element is a conscious act of refinement, not laziness." },
              { num: "02", title: "Material Truth", desc: "Surfaces express their honest nature without decorative concealment." },
              { num: "03", title: "Proportional Harmony", desc: "Spacing and scale derived from systematic rational relationships." }
            ].map(item => (
              <div key={item.num} className="space-y-3">
                <span className="text-xs font-mono text-neutral-300">{item.num}</span>
                <h3 className="text-lg font-medium text-black">{item.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="contemporary-minimal" />
    </div>
  );
};
