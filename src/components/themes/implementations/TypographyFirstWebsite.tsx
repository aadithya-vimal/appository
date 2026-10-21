"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const TypographyFirstWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FAFAF8] text-[#111] font-serif selection:bg-[#111] selection:text-white overflow-x-hidden text-left p-4 sm:p-16">
      {isStandalone && (
        <a href="/" className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-black text-white text-xs font-mono uppercase tracking-[0.3em] hover:bg-neutral-700 transition-all">
          ← APPOSITORY // TYPE-FIRST
        </a>
      )}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-6">
          <h1 className="text-[clamp(48px,8vw,100px)] font-extralight leading-none tracking-tight text-black">
            Typography<br />Is the<br /><em className="not-italic font-black">Design</em>
          </h1>
          <p className="text-base text-neutral-500 max-w-md leading-relaxed font-sans">
            When type carries the full compositional weight, the grid disappears and language itself becomes structure.
          </p>
        </header>
        <div className="space-y-8">
          {[
            { size: "text-6xl", weight: "font-black", text: "STRONG HIERARCHY" },
            { size: "text-2xl", weight: "font-light", text: "Followed by breathing room" },
            { size: "text-xs", weight: "font-mono", text: "SMALLEST DETAIL READS LAST · INFORMATION ARCHITECTURE THROUGH TYPE ALONE" }
          ].map((item, i) => (
            <div key={i} className={`${item.size} ${item.weight} tracking-tight`}>{item.text}</div>
          ))}
        </div>
      </div>
    </div>
  );
};
