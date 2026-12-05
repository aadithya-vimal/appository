"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const BookishWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#F0EDE5] text-[#2C2416] font-serif selection:bg-[#8B5E3C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="bookish" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">
      <div className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-4">
          <span className="text-[10px] font-sans uppercase tracking-[0.5em] text-[#8B5E3C]">SHELF · A READER'S INTERFACE</span>
          <h1 className="text-5xl sm:text-7xl font-normal tracking-tight text-[#1A1206]">The Books<br />We Keep</h1>
          <p className="text-sm text-[#5C4A2E] leading-8 max-w-xl">A design vocabulary drawn entirely from the physical book: cream stock, deckled edges, marginalia, chapter drops, and the warm dust of reading rooms.</p>
        </header>
        <div className="space-y-6 border-t border-[#C4B89A] pt-8">
          {[
            { title: "On Design", subtitle: "Paul Rand", note: "pp. 42–89 — marked extensively" },
            { title: "The Elements of Typographic Style", subtitle: "Robert Bringhurst", note: "Fourth edition, hardcover" },
            { title: "Thinking with Type", subtitle: "Ellen Lupton", note: "Second revised edition" }
          ].map(item => (
            <div key={item.title} className="flex justify-between items-baseline border-b border-[#D4C5A5] pb-4">
              <div>
                <span className="font-medium text-base">{item.title}</span>
                <span className="text-xs text-[#8B5E3C] ml-2 font-sans">— {item.subtitle}</span>
              </div>
              <span className="text-[10px] font-sans text-[#A09070] italic">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="bookish" />
    </div>
  );
};
