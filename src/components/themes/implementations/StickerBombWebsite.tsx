"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Flame, Zap, Heart, Star } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const StickerBombWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#18181B] text-white font-sans selection:bg-[#FACC15] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="sticker-bomb" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Skateboard deck background */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-white rounded-3xl bg-[#09090B] p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#FACC15] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-mono text-[#FACC15] uppercase tracking-[0.3em] font-black border-b-2 border-neutral-800 pb-3">
            <span>SKATE DECK VINYL COLLAGE // DIE-CUT ARCHIVE</span>
            <span>OVERLAP DENSITY: 88%</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white drop-shadow-[4px_4px_0px_#E11D48]">
            Sticker Bomb
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-bold">
            Thick vinyl die-cut peeling edges, UV gloss lamination, holographic foil badges, overlapping streetwear graphics, and skater decal culture.
          </p>
        </header>

        {/* Overlapping Die-Cut Stickers Showcase */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { text: "DO NOT TOUCH!", bg: "bg-[#EF4444]", border: "border-white", textCol: "text-white", rot: "rotate-[-6deg]" },
            { text: "100% ACID FREE", bg: "bg-[#FACC15]", border: "border-black", textCol: "text-black", rot: "rotate-[8deg]" },
            { text: "SKATE OR DIE", bg: "bg-[#3B82F6]", border: "border-white", textCol: "text-white", rot: "rotate-[-4deg]" },
            { text: "LIMITED DROP", bg: "bg-[#10B981]", border: "border-black", textCol: "text-black", rot: "rotate-[5deg]" },
            { text: "SUPER RAD", bg: "bg-[#EC4899]", border: "border-white", textCol: "text-white", rot: "rotate-[7deg]" },
            { text: "HOLO FOIL #04", bg: "bg-[#8B5CF6]", border: "border-white", textCol: "text-white", rot: "rotate-[-8deg]" },
            { text: "PURE ADRENALINE", bg: "bg-[#F97316]", border: "border-black", textCol: "text-black", rot: "rotate-[3deg]" },
            { text: "ALL CITY CREW", bg: "bg-white", border: "border-black", textCol: "text-black", rot: "rotate-[-5deg]" },
          ].map((sticker, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl ${sticker.bg} ${sticker.border} border-4 shadow-xl flex items-center justify-center text-center font-black uppercase text-sm tracking-wider transition-transform hover:scale-110 cursor-pointer ${sticker.rot} ${sticker.textCol}`}
            >
              {sticker.text}
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="sticker-bomb" footerNote={"WEATHERPROOF VINYL // UV RESISTANT INK SLAP EVERYWHERE"} />
    </div>
  );
};
