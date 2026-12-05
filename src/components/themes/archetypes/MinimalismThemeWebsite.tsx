"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MinimalismThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const MinimalismThemeWebsite: React.FC<MinimalismThemeWebsiteProps> = ({
  themeName = "Minimalism",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-white text-black font-sans selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="minimalism" isStandalone={isStandalone} />
      <div id="hero" className="p-6 sm:p-16">
      {/* Floating Standalone Return Button */}

      <div className="max-w-4xl mx-auto space-y-24">
        {/* Minimal Header */}
        <header className="flex flex-wrap gap-2 items-center justify-between border-b border-black pb-4 text-xs font-mono tracking-widest uppercase">
          <span>{themeName}</span>
          <span>01 / 01</span>
        </header>

        {/* Hero Section */}
        <section className="space-y-8 pt-8">
          <h1 className={`${isMobileView ? "text-4xl" : "text-6xl sm:text-8xl"} font-normal tracking-tighter leading-none`}>
            Less.
          </h1>
          <p className="text-sm sm:text-lg text-neutral-600 font-light max-w-lg leading-relaxed">
            Eliminate every element that does not actively contribute to comprehension. Whitespace is structural matter.
          </p>
        </section>

        {/* Minimal Rules Grid */}
        <section className={`grid gap-12 border-t border-black pt-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="space-y-2">
            <span className="font-mono text-xs text-neutral-400">01</span>
            <h3 className="font-medium text-sm">Monochrome</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Color is reserved exclusively for primary semantic focal points.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-neutral-400">02</span>
            <h3 className="font-medium text-sm">Proportion</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Spatial tension between typography and void replaces decorative borders.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-neutral-400">03</span>
            <h3 className="font-medium text-sm">Restraint</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Zero drop shadows, zero gradient fills, zero superfluous layout wrappers.
            </p>
          </div>
        </section>

        {/* Minimal Callout */}
        <div className="pt-8 border-t border-neutral-200 flex items-center justify-between text-xs font-mono">
          <span className="text-neutral-500">Radical Reduction Paradigm</span>
          <a href="#explore" className="hover:underline flex items-center gap-1 text-black font-semibold">
            <span>INDEX</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="minimalism" />
    </div>
  );
};
