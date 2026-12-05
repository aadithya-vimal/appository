"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Sparkles, Compass, Feather } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ModernismMovementWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F5EFEB] text-[#1A1816] font-serif selection:bg-[#3D2C20] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="modernism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-3xl mx-auto space-y-16">
        <header className="space-y-6 pt-10 border-b border-[#D8CEBF] pb-12">
          <div className="flex justify-between items-center text-[10px] font-sans text-[#7A6A58] uppercase tracking-[0.4em]">
            <span>THE MODERNIST REVOLUTION // PARIS &amp; LONDON 1922</span>
            <span>EZRA POUND: "MAKE IT NEW"</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-extralight tracking-tight text-[#1A1816] leading-none">
            Stream of<br /><span className="italic font-normal">Consciousness</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed font-sans font-light">
            Virginia Woolf walking through London streets, James Joyce charting June 16, 1904 Dublin through mythic parallels, and the radical fracture of linear narrative time.
          </p>
        </header>

        {/* Literary Modernist Canonical Texts */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              author: "JAMES JOYCE // 1922",
              work: "Ulysses",
              desc: "Eighteen distinct stylistic episodes mirroring Homer's Odyssey, culminating in Molly Bloom's unpunctuated soliloquy of affirmation.",
            },
            {
              author: "VIRGINIA WOOLF // 1925",
              work: "Mrs Dalloway",
              desc: "A single June day in Westminster where Big Ben strikes the hours, interweaving interior monologues across memory and shellshock.",
            },
            {
              author: "T.S. ELIOT // 1922",
              work: "The Waste Land",
              desc: "Fractured polyphonic voices shifting through Sanskrit, Italian, French, and vernacular Cockney across the modern spiritual drought.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-2 border-t border-[#D8CEBF] pt-4">
              <span className="text-[10px] font-sans text-[#7A6A58] uppercase tracking-wider block font-bold">
                {item.author}
              </span>
              <h3 className="text-xl font-normal italic text-[#1A1816]">{item.work}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modernism" footerNote={"SHAKESPEARE AND COMPANY // SYLVIA BEACH FIRST EDITION THESE FRAGMENTS I HAVE SHORED AGAINST MY RUINS"} />
    </div>
  );
};
