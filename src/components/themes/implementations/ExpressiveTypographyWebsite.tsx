"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ExpressiveTypographyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [hovered, setHovered] = useState<number | null>(null);
  const words = [
    { text: "LOUD", size: "text-[80px] sm:text-[130px]", color: "#FF3366", transform: "skewX(-5deg)" },
    { text: "quiet", size: "text-[28px] sm:text-[40px]", color: "#888", transform: "none" },
    { text: "BOLD", size: "text-[70px] sm:text-[110px]", color: "#111", transform: "none", weight: "font-black" },
    { text: "fragile", size: "text-[20px] sm:text-[28px]", color: "#BBB", transform: "italic" },
  ];
  return (
    <div className="relative min-h-screen w-full bg-[#F8F5F0] font-sans selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="expressive-typography" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      <div className="max-w-4xl mx-auto space-y-4 pt-10">
        <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest">EXPRESSIVE TYPOGRAPHY SYSTEM · EMOTIONAL WEIGHT AT SCALE</span>
        <div className="space-y-1">
          {words.map((w, i) => (
            <div key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`${w.size} ${w.weight || 'font-extralight'} leading-none cursor-default transition-all duration-300`}
              style={{
                color: hovered === i ? '#FF3366' : w.color,
                transform: w.transform !== 'italic' ? w.transform : undefined,
                fontStyle: w.transform === 'italic' ? 'italic' : 'normal'
              }}>
              {w.text}
            </div>
          ))}
        </div>
        <p className="text-xs text-neutral-500 max-w-md leading-relaxed mt-8 font-sans">
          Type size, weight, and spacing used as expressive instruments — each letter-form carrying emotional subtext beyond its literal meaning.
        </p>
      </div>
      </div>
      <ThemeEcosystemSuite slug="expressive-typography" />
    </div>
  );
};
