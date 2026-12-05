"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Layers, Box } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const PostmodernWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFF0E5] text-[#222222] font-serif selection:bg-[#FF85A1] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="postmodern" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#222222] rounded-3xl bg-[#B8E2F2] p-8 sm:p-12 space-y-6 shadow-[10px_10px_0px_#FFA07A] relative">
          {/* Ironic broken pediment icon */}
          <div className="flex justify-between items-center text-xs font-sans text-[#222222] uppercase tracking-[0.3em] font-black border-b-2 border-[#222222] pb-3">
            <span>ROBERT VENTURI ARCHITECTURAL DISCOURSE // 1972</span>
            <span>"LESS IS A BORE"</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black italic tracking-tight text-[#222222] leading-none">
            Complexity &amp;<br />Contradiction
          </h1>

          <p className="text-xs sm:text-sm text-[#444444] max-w-xl leading-relaxed font-sans font-medium">
            Playful historicist pastiche, broken classical pediments, faux-terrazzo surfaces, decorative capitals supporting arbitrary lintels, and cheerful aesthetic irony.
          </p>
        </header>

        {/* Postmodern Dialogues */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "The Broken Pediment",
              source: "Michael Graves / Portland Building",
              desc: "Classical triangular pediment split in half and exaggerated into massive turquoise fiberglass wall ribbons.",
            },
            {
              title: "Ornament as Hero",
              source: "Charles Jencks Discourse",
              desc: "Rejection of Miesian functional austerity in favor of witty, multi-coded historical quotation and polychromy.",
            },
            {
              title: "Printed Plastic Laminate",
              source: "Abet Print Bacterio Pattern",
              desc: "High-pressure decorative Formica plastic mimicking marble, lapis lazuli, and amoebic microscopic bacilli.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border-3 border-[#222222] space-y-2 shadow-[6px_6px_0px_#98FB98]"
            >
              <span className="text-[10px] font-sans text-[#E05A47] font-black uppercase block">
                {item.source}
              </span>
              <h3 className="text-xl font-black italic text-[#222222]">{item.title}</h3>
              <p className="text-xs text-[#555555] leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="postmodern" footerNote={"LEARNING FROM LAS VEGAS · 1972 THE DUCK VS. THE DECORATED SHED"} />
    </div>
  );
};
