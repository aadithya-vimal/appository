"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Sparkles, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const WoodblockMokuHangaWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F7F2E6] text-[#241E19] font-serif selection:bg-[#1E3A8A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="woodblock" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Hand-carved cherry wood grain & baren rubbings */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#1E3A8A] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#1E3A8A] uppercase tracking-[0.3em] font-bold">
            <span>UKIYO-E WOODBLOCK GUILD // YAMAZAKURA MOUNTAIN CHERRY BLOCKS</span>
            <span className="text-[#78350F]">BAMBOO BAREN HAND-BURNISHED</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#241E19] leading-none">
            Cherry Wood &amp;<br /><span className="text-[#1E3A8A] not-italic font-normal">Prussian Blue</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Carving chisel gouges along the grain of mountain cherry planks, mixing imported Berlin Prussian blue pigment with rice flour paste, and burnishing damp mulberry washi paper with circular baren strokes.
          </p>
        </header>

        {/* The Four Masters of Ukiyo-e Production */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              role: "ESHU // THE PAINTER",
              craft: "Master Katsushika Hokusai",
              desc: "Drawing the original master design in pure black sumi ink on ultra-thin minogami paper to be pasted face-down onto wood.",
            },
            {
              role: "HORISHI // THE CARVER",
              craft: "Gouge & Knife Precision",
              desc: "Carving hairline strands of courtesans' hair measuring less than a hair's breadth with Japanese high-carbon steel chisels.",
            },
            {
              role: "SURISHI // THE PRINTER",
              craft: "Baren Pressure Modulation",
              desc: "Applying graduated bokashi color fades across evening skies using water-damped horsehair brushes and circular rubbing pressure.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#DDD3BF] space-y-2 shadow-sm hover:border-[#1E3A8A] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#1E3A8A] uppercase tracking-wider block font-bold">
                {item.craft}
              </span>
              <h3 className="text-lg font-normal italic text-[#241E19]">{item.role}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="woodblock" footerNote={"THIRTY-SIX VIEWS OF MOUNT FUJI // EDO MEISHI ZUE ARCHIVE ECHIZEN KOZO WASHI FIBER IMPREGNATION"} />
    </div>
  );
};
