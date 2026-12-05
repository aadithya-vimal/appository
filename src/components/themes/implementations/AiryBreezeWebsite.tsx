"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Wind, Compass, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AiryBreezeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#F2F8F9] via-[#F8FAFB] to-[#F1F6F8] text-[#334155] font-sans selection:bg-[#E0F2FE] selection:text-[#0369A1] overflow-x-clip text-left">
      <ThemeNavbar slug="airy" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Floating airy breeze atmosphere */}
      <div className="max-w-4xl mx-auto space-y-20">
        <header className="border border-sky-100 rounded-[40px] bg-white/70 backdrop-blur-md p-8 sm:p-16 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#0284C7] uppercase tracking-[0.3em] font-bold">
            <span>NATURAL CROSS-VENTILATION // 20-FOOT CEILING TROPICAL PAVILION</span>
            <span className="flex items-center gap-2 text-sky-600">
              <Wind className="w-4 h-4 animate-pulse" />
              TRADE WINDS: 14 KNOTS
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-extralight tracking-tight text-[#0F172A] leading-none">
            Weightless Air &amp;<br /><span className="text-[#0284C7] font-light italic">Sheer Voile</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed font-light">
            Soaring pavilion ceilings letting warm air rise freely into high clerestory louvers, sheer linen drapery undulating with coastal gusts, and an architecture that dissolves into the sky.
          </p>
        </header>

        {/* Passive Aerodynamic Principles */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              system: "STACK EFFECT CONVECTION",
              flow: "Passive Vertical Exhaust",
              desc: "Hot air naturally escapes through continuous ridge roof monitors, drawing cool sea air across sunken shaded living rooms.",
            },
            {
              system: "BILLOWING VOILE CURTAINS",
              flow: "Diffused Wind Moderation",
              desc: "Floor-to-ceiling sheer linen diffuses strong midday gusts into a gentle, continuous, cooling whisper across bare skin.",
            },
            {
              system: "CANTILEVERED PARASOL ROOF",
              flow: "Zero Structural Walls",
              desc: "Four slender steel posts supporting an oversized bamboo-slat canopy that floats entirely open to the surrounding horizon.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/80 border border-sky-100 space-y-2 shadow-sm hover:border-sky-300 transition-colors"
            >
              <span className="text-[10px] font-mono text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.flow}
              </span>
              <h3 className="text-base font-medium text-[#0F172A]">{item.system}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="airy" footerNote={"ZERO AIR-CONDITIONING // 100% NATURAL THERMAL REGULATION AIR EXCHANGE RATE: 12 COMPLETE CYCLES PER HOUR"} />
    </div>
  );
};
