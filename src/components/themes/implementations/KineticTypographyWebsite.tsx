"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const KineticTypographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [tick, setTick] = useState(0);
  const words = ["Motion.", "Rhythm.", "Energy.", "Pulse.", "Flow."];

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 1800);
    return () => clearInterval(interval);
  }, []);

  const current = words[tick % words.length];

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0A] text-white font-sans overflow-x-clip text-left">
      <ThemeNavbar slug="kinetic-typography" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.5em]">KINETIC TYPOGRAPHY · TYPE IN TIME</span>
        <div className="min-h-48 flex items-center">
          <h1 key={current} className={`${isMobileView ? "text-4xl break-words" : "text-[clamp(60px,12vw,140px)]"} font-black leading-none tracking-tight text-white transition-all duration-500`}>
            {current}
          </h1>
        </div>
        <p className="text-xs text-white/40 max-w-md leading-relaxed">
          Type that moves communicates energy the static page cannot. Pacing, rhythm, entrance — each word earns its moment.
        </p>
        <div className={`grid gap-px bg-white/10 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {["ENTRANCE", "HOLD", "EXIT"].map(s => (
            <div key={s} className="p-6 bg-[#0A0A0A]">
              <span className="text-xs font-mono text-white/50 uppercase tracking-widest">{s}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="kinetic-typography" />
    </div>
  );
};
