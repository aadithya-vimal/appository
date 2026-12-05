"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Type, Grid, Check } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MonospaceWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAFAF7] text-[#1A1A1A] font-mono selection:bg-[#1A1A1A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="monospace" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-3xl mx-auto space-y-12">
        <header className="border-b-2 border-black pb-8 space-y-4">
          <div className="flex justify-between text-xs text-neutral-500 uppercase tracking-widest">
            <span>FIXED-WIDTH SYSTEM</span>
            <span>1CH = 0.60EM STRICT</span>
            <span>80 COLS</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-bold tracking-tighter uppercase leading-none">
            Monospaced<br />Typography
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Every character occupies an identical bounding box: 'i', 'w', and space share the exact same advance width. Layout derived directly from character cell geometry.
          </p>
        </header>

        {/* ASCII grid display */}
        <div className="border border-black p-6 bg-white space-y-4 shadow-[4px_4px_0px_#000]">
          <div className="text-xs text-neutral-400 border-b border-neutral-200 pb-2">
            01234567890123456789012345678901234567890123456789012345678901234567890123456789
          </div>

          <pre className="text-xs leading-5 overflow-x-auto">
{`+-----------------------------------------------------------------------------+
| COLUMN 1 [24CH]          | COLUMN 2 [24CH]          | COLUMN 3 [24CH]       |
+--------------------------+--------------------------+-----------------------+
| Fixed Advance Metrics    | Tabular Alignment        | Optical Punctuation   |
| Width: 9.6px per glyph   | Commas & periods stack   | Brackets enclose with |
| Height: 18.0px per line  | strictly in vertical rows| predictable geometry  |
+-----------------------------------------------------------------------------+`}
          </pre>
        </div>

        {/* 3 Principles */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              principle: "RULE 01 // GRID CADENCE",
              desc: "Whitespace is not an arbitrary margin; it is an exact integer multiple of character cells.",
            },
            {
              principle: "RULE 02 // TABULAR TRUTH",
              desc: "Financial data, source code, and poetry align vertically without delicate table styling.",
            },
            {
              principle: "RULE 03 // TYPEWRITER HERITAGE",
              desc: "From Sholes & Glidden 1873 to terminal emulators: mechanical certainty in every keystroke.",
            },
          ].map((item, i) => (
            <div key={i} className="border-t-2 border-black pt-4 space-y-2">
              <span className="text-[10px] font-bold text-neutral-500 block">{item.principle}</span>
              <p className="text-xs text-neutral-700 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="monospace" footerNote={"GLYPH ADVANCE: 600 FONT UNITS KERNING: DISABLED BY DEFINITION"} />
    </div>
  );
};
