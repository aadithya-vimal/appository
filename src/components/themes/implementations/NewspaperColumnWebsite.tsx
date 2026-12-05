"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Bookmark, Share2, Clock, Feather } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NewspaperColumnWebsiteProps {
  isStandalone?: boolean;
}

export const NewspaperColumnWebsite: React.FC<NewspaperColumnWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF9F5] text-[#1A1A1A] font-serif selection:bg-[#1A1A1A] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="newspaper-column" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-b-2 border-black pb-6 space-y-2 text-center">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-neutral-500 font-bold block">
            THE TRIBUNE FORUM · ESSAYS & OPINION DISPATCHES
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
            The Op-Ed Column
          </h1>
          <div className="text-xs font-sans text-neutral-600 pt-2">
            By Arthur St. Claire · Contributing Political Correspondent
          </div>
        </header>

        {/* 3-Column Newspaper Article Body */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} text-xs leading-relaxed text-justify border-b border-neutral-300 pb-8`}>
          <div className="space-y-4">
            <p>
              <span className="float-left text-5xl font-serif font-black leading-none pr-3 pt-1">I</span>
              T IS A TRUISM of civic history that the architecture of our public discourse reflects the physical and typographic instruments of its distribution. In the era of the hand-cranked printing press, the deliberate tempo of typesetting enforced a corresponding pause between sentiment and broadcast.
            </p>
            <p>
              Ideas were subjected to the physical friction of metal slugs, ink rollers, and drying reams. The compositor acted as an inadvertent editor of passions.
            </p>
          </div>
          <div className="space-y-4 border-l border-neutral-200 pl-6">
            <p>
              Today, the instantaneity of algorithmic feed networks has eradicated this mechanical latency. An unfiltered impulse travels from cortical synapse to global dissemination in milliseconds, bypassing the contemplative reservoirs that once moderated civic debate.
            </p>
            <p>
              What we gain in sheer velocity, we pay for in nuance and structural equilibrium. The column must reclaim its status as an oasis of deliberate prose.
            </p>
          </div>
          <div className="space-y-4 border-l border-neutral-200 pl-6">
            <p>
              To read a broadsheet column is to submit oneself to a formal cadence. The vertical rules enforce boundaries; the justified text demands disciplined thought; the serif letterform honors our collective cultural memory.
            </p>
            <p>
              In defending the typographical broadsheet, we are not defending nostalgia; we are defending the conditions necessary for rational democratic inquiry.
            </p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="newspaper-column" />
    </div>
  );
};
