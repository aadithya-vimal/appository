"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Feather, Heart, Mail, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HandwrittenLetterWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E6] text-[#1D2A44] font-serif selection:bg-[#C2D1E8] selection:text-[#1D2A44] overflow-x-clip text-left">
      <ThemeNavbar slug="handwritten" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Deckle edge paper texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#D4AF37] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#831843] uppercase tracking-[0.3em] font-bold">
            <span>MONTBLANC MEISTERSTÜCK 149 // 18K GOLD FLEX NIB</span>
            <span className="text-[#1D2A44]">DECKLE-EDGE COTTON STATIONERY</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#1D2A44] leading-none">
            Cursive Script &amp;<br /><span className="text-[#831843] not-italic font-normal">Burgundy Wax</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Midnight blue fountain pen ink flowing wet from an engraved dual-tone gold nib, shading delicately across handmade deckled cotton rag paper, folded by hand, and sealed with hot beeswax.
          </p>
        </header>

        {/* Epistolary Elements */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "18K HAND-GROUND GOLD NIB",
              art: "Line Variation & Flex",
              desc: "Yielding gently under varying hand pressure to create dramatic calligraphy swells between hairline upstrokes and thick downstrokes.",
            },
            {
              item: "FERRIS WHEEL PRESS INK",
              art: "Midnight Blue Shading",
              desc: "Rich pigment pooling darker where the nib pauses, drying with subtle red sheen around letter loops.",
            },
            {
              item: "CRANSTON DECKLE-EDGE RAG",
              art: "Handmade 100% Cotton",
              desc: "Feathered raw deckle borders formed on wooden papermaking moulds with exquisite tactile tooth and archival permanence.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E0D4BE] space-y-2 shadow-sm hover:border-[#D4AF37] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#831843] uppercase tracking-wider block font-bold">
                {card.art}
              </span>
              <h3 className="text-xl font-normal italic text-[#1D2A44]">{card.item}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="handwritten" footerNote={"SIGNED WITH DEEPEST AFFECTION // AN ENVELOPE CROSSED OVER OCEAN WATERS POSTMARKED: 24TH OF OCTOBER"} />
    </div>
  );
};
