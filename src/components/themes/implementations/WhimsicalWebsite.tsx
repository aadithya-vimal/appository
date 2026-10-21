"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Moon, Sparkles, Wind, Feather } from "lucide-react";

export const WhimsicalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5F0] text-[#382E39] font-serif selection:bg-[#C3A9E8] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#C3A9E8] text-[#382E39] text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#382E39] hover:text-white transition-all shadow-md"
        >
          ← APPOSITORY // WHIMSICAL
        </a>
      )}

      {/* Gentle enchanted starry cloud background */}
      <div className="max-w-3xl mx-auto space-y-12">
        <header className="border border-[#E0D0C1] rounded-[36px] bg-white/80 backdrop-blur-sm p-8 sm:p-14 space-y-6 text-center shadow-lg">
          <div className="flex justify-center items-center gap-3 text-xs text-[#8A7196] uppercase tracking-[0.3em] font-sans">
            <Moon className="w-4 h-4 text-[#A88BB8]" />
            <span>THE ENCHANTED FOREST // TALES BEYOND THE LOOKING-GLASS</span>
            <Sparkles className="w-4 h-4 text-[#A88BB8]" />
          </div>

          <h1 className="text-5xl sm:text-8xl font-normal italic tracking-tight text-[#382E39] leading-none">
            Where Dreams<br />Wander
          </h1>

          <p className="text-xs sm:text-sm text-[#6E5D73] max-w-md mx-auto leading-relaxed font-sans">
            Floating clockwork fireflies, teacups conversing with the wind, mossy woodland paths that lead to nowhere in particular, and starlight gathered in glass jars.
          </p>
        </header>

        {/* Whimsical vignettes */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "The Midnight Teahouse",
              sub: "Brewed Under Crescent Moon",
              desc: "Chamomile tea brewed with morning dew collected from dandelion seeds, sweetened with candied lavender honey.",
            },
            {
              title: "Paper Origami Cranes",
              sub: "Folded With Pure Wish",
              desc: "Carrying handwritten messages across the twilight breeze to distant valleys where the willow trees whisper.",
            },
            {
              title: "The Clockwork Owl",
              sub: "Guardian of the Attic Library",
              desc: "With brass gears and amber glass eyes, guarding leather-bound fairy tales written in languages forgotten by mortals.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/70 border border-[#E0D0C1] space-y-2 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-[10px] font-sans text-[#8A7196] uppercase tracking-wider block font-bold">
                {card.sub}
              </span>
              <h3 className="text-xl font-normal italic text-[#382E39]">{card.title}</h3>
              <p className="text-xs text-[#6E5D73] leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E0D0C1] pt-6 flex flex-wrap justify-between text-xs font-sans text-[#8A7196] uppercase tracking-widest">
          <span>ILLUSTRATED BY HAND WITH WATERCOLOR &amp; SEPIA INK</span>
          <span>ONCE UPON A TIME · ALWAYS</span>
        </footer>
      </div>
    </div>
  );
};
