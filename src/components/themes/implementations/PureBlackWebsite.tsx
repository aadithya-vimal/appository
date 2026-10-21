"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const PureBlackWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FFFFFF] font-mono selection:bg-white selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-white text-black text-[10px] uppercase tracking-[0.25em] font-black hover:bg-neutral-300 transition-all shadow-sm"
        >
          ← APPOSITORY // ABSOLUTE-000
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-20">
        <header className="space-y-6 pt-10 border-b border-[#222222] pb-12">
          <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.5em] text-[#666666]">
            <span>HEXADECIMAL #000000 // ZERO LIGHT REFLECTANCE</span>
            <span>0.000 LUX</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-white leading-none">
            Pure Black
          </h1>

          <p className="text-xs sm:text-sm text-[#888888] max-w-md leading-relaxed font-light">
            Ad Reinhardt: "The last painting which anyone can make." Complete absence of chromatic light, infinite contrast ratio, and the uncompromising beauty of absolute void.
          </p>
        </header>

        {/* Monochromatic Axioms */}
        <div className={`grid gap-12 border-t border-[#222222] pt-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              code: "01 // VOID",
              title: "Absolute Absorption",
              desc: "Where all light wavelengths (380nm to 750nm) are absorbed without specular reflection or chromatic scatter.",
            },
            {
              code: "02 // RIGOR",
              title: "Monochrome Purity",
              desc: "Eliminating the decorative distraction of color to expose pure proportion, typographic scale, and structural truth.",
            },
            {
              code: "03 // SILENCE",
              title: "The Ultimate Canvas",
              desc: "Black is not the absence of art; it is the primordial substrate from which all form, thought, and typography emerge.",
            },
          ].map((item) => (
            <div key={item.code} className="space-y-3">
              <span className="text-[10px] text-[#666666] block font-bold">{item.code}</span>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white">{item.title}</h3>
              <p className="text-xs text-[#888888] leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#222222] pt-6 flex justify-between text-xs text-[#555555] uppercase tracking-widest font-bold">
          <span>KAZIMIR MALEVICH // BLACK SQUARE 1915</span>
          <span>THE SUPREMATIST ZERO OF FORM</span>
        </footer>
      </div>
    </div>
  );
};
