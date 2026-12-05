"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Heart, Sun } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SoftFashionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F5F2EB] text-[#332A24] font-serif selection:bg-[#D5C2B1] selection:text-[#332A24] overflow-x-clip text-left">
      <ThemeNavbar slug="soft-fashion" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#DDD3C4] rounded-[36px] bg-white/80 p-8 sm:p-14 space-y-6 text-center shadow-sm backdrop-blur-sm">
          <div className="flex justify-center items-center gap-2 text-xs font-sans text-[#8C7462] uppercase tracking-[0.3em] font-bold">
            <span>MONGOLIAN HIGHLANDS // 13.5 MICRON BABY CASHMERE</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#332A24] leading-none">
            Unspun Wool &amp;<br /><span className="font-normal text-[#8C7462] not-italic">Baby Cashmere</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed font-sans font-light">
            Gently combed underfleece from Capra Hircus kids during their first spring shedding, custom spun into cloud-soft ribbed cardigans and double-faced vicuña wraps.
          </p>
        </header>

        {/* Soft Knitwear Collections */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "THE CHUNKY CABLE TURTLENECK",
              gauge: "3-Gauge Pure Cashmere",
              desc: "Hand-linked oversized ribbed neckline falling softly around the collarbones, knitted from four plies of unbleached natural yarn.",
            },
            {
              item: "DOUBLE-FACED LOUNGE PANT",
              gauge: "Seamless Wholegarment Knit",
              desc: "Zero interior seams for completely frictionless skin comfort, with an elasticated cashmere drawstring waistband.",
            },
            {
              item: "VICUÑA TRAVEL BLANKET",
              gauge: "Golden Andean Fiber",
              desc: "The rarest natural animal fiber on earth, finished with raw fringed edges in its natural golden-cinnamon untreated hue.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#DDD3C4] space-y-2 shadow-sm hover:border-[#8C7462] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#8C7462] uppercase tracking-wider block font-bold">
                {card.gauge}
              </span>
              <h3 className="text-lg font-normal italic text-[#332A24]">{card.item}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="soft-fashion" footerNote={"SUSTAINABLY COMBED · ETHICAL SHEPHERD STEWARDSHIP SOLOMEO UMBRIA ATELIER KNITTING TRADITION"} />
    </div>
  );
};
