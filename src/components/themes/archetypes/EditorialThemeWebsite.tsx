"use client";

import React, { useState } from "react";
import { BookOpen, ArrowRight, Share2, Eye } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface EditorialThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const EditorialThemeWebsite: React.FC<EditorialThemeWebsiteProps> = ({
  themeName = "Editorial Magazine",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [readProgress, setReadProgress] = useState(65);

  return (
    <div className="relative min-h-screen w-full bg-[#FBFBFA] text-[#191919] font-serif selection:bg-[#E2E8F0] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="editorial-magazine" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">
      {/* Floating Standalone Return Button */}

      <article className="max-w-4xl mx-auto space-y-10">
        {/* Newspaper / Magazine Masthead */}
        <header className="border-b-2 border-black pb-4 text-center space-y-2">
          <div className="flex items-center justify-between text-[11px] font-sans uppercase tracking-widest text-[#666666] border-b border-gray-200 pb-2">
            <span>Vol. XIV • No. 8</span>
            <span>The Architectural Review</span>
            <span>Digital Edition</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-normal tracking-tight uppercase font-serif py-2">
            {themeName}
          </h1>
          <div className="text-xs font-sans italic text-[#555555]">
            Investigating visual syntax, typesetting density, and typographic structure.
          </div>
        </header>

        {/* Lead Headline & Pull Quote */}
        <div className="space-y-6">
          <h2 className={`${isMobileView ? "text-2xl" : "text-3xl sm:text-4xl"} font-normal leading-tight tracking-tight`}>
            When words become architecture: The enduring power of publication typography.
          </h2>

          <div className="p-6 border-l-4 border-black bg-gray-50 italic text-lg sm:text-xl text-[#333333] leading-relaxed">
            “A page is not an empty canvas for decoration; it is a physical container for thought, measured in picas and punctuated by silence.”
          </div>
        </div>

        {/* Multi-Column Article Content */}
        <div className={`text-base leading-relaxed text-[#2A2A2A] gap-8 ${isMobileView ? "space-y-4" : "columns-2 gap-8"}`}>
          <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none">
            Publication design operates on rules established over centuries of editorial craftsmanship. The relationship between margin width, column gutters, and vertical baseline rhythms creates a cadence that guides reading consciousness.
          </p>
          <p className="mt-4">
            In digital spaces where transient notifications fragment human attention, the editorial aesthetic restores narrative dignity. Deliberate serif headings, disciplined hierarchy, and generous leading invite sustained comprehension rather than superficial skimming.
          </p>
          <p className="mt-4">
            Every typeface selected within this design system communicates deliberate editorial provenance. It avoids the default utilitarianism of contemporary tech interfaces in favor of cultural depth and literary authority.
          </p>
        </div>

        {/* Article Metadata Footer */}
        <div className="pt-6 border-t border-black flex flex-wrap items-center justify-between gap-4 font-sans text-xs text-[#666666]">
          <div className="flex items-center gap-4">
            <span>Published by Appository Press</span>
            <span>•</span>
            <span>Read Time: 4 Mins</span>
          </div>
          <button className="px-4 py-2 border border-black hover:bg-black hover:text-white font-bold uppercase transition-colors">
            Share Journal Dispatch
          </button>
        </div>
      </article>
      </div>
      <ThemeEcosystemSuite slug="editorial-magazine" />
    </div>
  );
};
