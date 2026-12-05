"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const LiteraryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#FAFAF7] text-[#1E1C18] font-serif selection:bg-[#1E1C18] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="literary" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-16">
      <div className="max-w-2xl mx-auto space-y-10">
        <header className="text-center space-y-4">
          <h1 className="text-4xl sm:text-6xl font-normal italic tracking-tight text-[#1E1C18]">
            The Sentence<br />as Architecture
          </h1>
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-neutral-400">LITERARY INTERFACE · FICTION, ESSAY, POETRY</span>
        </header>
        <div className="space-y-6 text-sm leading-9 text-[#3D3A32]">
          <p>In a good sentence, every word is necessary. Remove one and the meaning shifts; add one and the air leaks out. Typography must honor this discipline: generous leading for thinking room, classical serif for reading authority, and margins wide enough for the reader's own thoughts.</p>
          <p>The literary interface is the inverse of the UI: where the interface disappears, the text appears. Paragraphs breathe. Pages turn without announcement. The reader is left alone with the work.</p>
        </div>
        <div className={`grid gap-6 border-t border-[#DDD5C0] pt-8 ${isMobileView ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {["Fiction", "Nonfiction", "Poetry"].map(genre => (
            <div key={genre} className="text-center space-y-1">
              <h3 className="text-xl font-light italic">{genre}</h3>
              <p className="text-[10px] font-sans uppercase tracking-widest text-neutral-400">Category</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="literary" />
    </div>
  );
};
