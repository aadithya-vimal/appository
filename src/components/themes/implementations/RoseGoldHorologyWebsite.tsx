"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Clock, Sparkles, Compass, Shield } from "lucide-react";

export const RoseGoldHorologyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#181112] text-[#FCE7E7] font-serif selection:bg-[#FB7185] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FB7185] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // 18K-5N-ROSE-GOLD
        </a>
      )}

      {/* 18K 5N rose gold blush reflection */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#FB7185]/60 bg-[#241517] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#FB7185] uppercase tracking-[0.3em] font-bold border-b border-[#472227] pb-3">
            <span>GENEVA HAUTE HORLOGERIE // 18-KARAT 5N ROSE GOLD CHRONOGRAPH</span>
            <span className="text-white">POINÇON DE GENÈVE CERTIFIED</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            18K 5N Rose &amp;<br /><span className="text-[#FB7185] not-italic font-normal">Clous de Paris</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Seventy-five percent pure yellow gold alloyed with twenty-one percent copper and four percent silver to yield a soft warm blush, hand-guilloché hobnail dials, and polished bevel angles.
          </p>
        </header>

        {/* Metallurgical Alloy Composition */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "750 ‰", label: "Pure Fine Gold", sub: "18-Karat Purity" },
            { metric: "205 ‰", label: "Electrolytic Copper", sub: "Warm Pink Blush Tint" },
            { metric: "45 ‰", label: "Sterling Silver", sub: "Color Stabilization" },
            { metric: "5N ALLOY", label: "Swiss Metallurgy", sub: "Deepest Red-Gold Standard" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#1F1214] border border-[#FB7185]/40 space-y-1">
              <span className="text-[10px] font-mono text-[#FB7185] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-bold text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Haute Horlogerie Craftsmanship */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              detail: "HAND-GUILLOCHÉ DIAL",
              craft: "Manual Rose Engine Lathe",
              desc: "Cutting microscopic interlocking pyramid hobnails into solid gold dial blanks with a foot-pedal rose engine.",
            },
            {
              detail: "ANGLED BEVELS (ANGLAGE)",
              craft: "Gentian Wood & Diamond Paste",
              desc: "Hand-bevelling the edges of bridge plates to a mirror-polished 45-degree angle that catches every flicker of candlelight.",
            },
            {
              detail: "COLUMN-WHEEL LATERAL CLUTCH",
              craft: "Flyback Chronograph Complication",
              desc: "A polished eight-pillar steel column wheel coordinating start, stop, and instant flyback reset pushers.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-[#1F1214] border border-[#FB7185]/30 space-y-2 hover:border-[#FB7185] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#FB7185] font-bold uppercase block">{card.craft}</span>
              <h3 className="text-base font-normal italic text-white">{card.detail}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#472227] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>PATEK PHILIPPE &amp; AUDEMARS PIGUET GENEVA HALLMARK</span>
          <span>YOU NEVER ACTUALLY OWN A PATEK PHILIPPE. YOU MERELY LOOK AFTER IT</span>
        </footer>
      </div>
    </div>
  );
};
