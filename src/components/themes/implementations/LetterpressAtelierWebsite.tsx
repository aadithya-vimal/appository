"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Sparkles, Compass, Hammer } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const LetterpressAtelierWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E8] text-[#1E1C1A] font-serif selection:bg-[#DC2626] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="letterpress" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Deep tactile bite deboss indentation */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#1E1C1A] bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#1E1C1A] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#DC2626] uppercase tracking-[0.3em] font-black border-b-2 border-[#1E1C1A] pb-3">
            <span>HEIDELBERG T-PLATEN "WINDMILL" // CRANE'S LETTRA 600 GSM COTTON</span>
            <span className="text-[#1E1C1A]">IMPRESSION: 0.8MM DEEP BITE</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-[#1E1C1A] leading-none">
            Handset Lead &amp;<br /><span className="text-[#DC2626]">Deep Bite</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Setting individual foundry lead type into wooden composing sticks, inking rollers with thick viscous rubber-based ink, and slamming steel platen jaws together to bite deep three-dimensional relief into pillow-soft 100% cotton rag.
          </p>
        </header>

        {/* Tactile Letterpress Mechanics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              process: "HANDSET FOUNDRY LEAD TYPE",
              press: "Bauer Bodoni 48pt Lead Sorts",
              desc: "Hand-justified with copper and brass letter-spacing shims locked into cast iron chases using mechanical quoins.",
            },
            {
              process: "BLIND DEBOSS IMPRESSION",
              press: "Zero Ink · Pure Pressure Bite",
              desc: "Pressing un-inked magnesium dies deep into paper fibers, creating sublime tactile typography visible purely through light and shadow.",
            },
            {
              process: "EDGE FOILING & GILDING",
              press: "24-Karat Gold Edge Foil",
              desc: "Clamping the finished 500-card stack in heavy iron bookbinding vises to hand-sand and hot-stamp metallic edges.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-[#1E1C1A] space-y-2 shadow-[4px_4px_0px_#1E1C1A] hover:border-[#DC2626] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#DC2626] uppercase tracking-wider block font-bold">
                {item.press}
              </span>
              <h3 className="text-base font-bold uppercase text-[#1E1C1A]">{item.process}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="letterpress" footerNote={"THE IMPRESSION YOU CAN FEEL WITH YOUR FINGERTIPS // HISTORIC GUILD PLATEN SPEED: 1,800 SHEETS PER HOUR"} />
    </div>
  );
};
