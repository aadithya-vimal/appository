"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Moon, Eye, ShieldAlert } from "lucide-react";

export const DarkFantasyLoreWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080505] text-[#D8D2CB] font-serif selection:bg-[#8B0000] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#8B0000] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(139,0,0,0.8)]"
        >
          ← APPOSITORY // BERSERK-ECLIPSE
        </a>
      )}

      {/* Red eclipse blood moon radiance */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#8B0000] rounded-none bg-[#120A0A] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#000] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#8B0000] uppercase tracking-[0.3em] font-black border-b border-[#8B0000]/40 pb-3">
            <span>THE ASTRAL ECLIPSE // BRAND OF SACRIFICE BLEEDING</span>
            <span className="text-neutral-400">YHARNAM NIGHT OF THE HUNT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Brand of Sacrifice &amp;<br /><span className="text-[#8B0000]">Eldritch Moon</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans">
            A hundred-pound slab of raw iron swung against grotesque apostles, serrated saw cleavers clicking open in Victorian fog, and the maddening insight of Great Ones peering from the cosmos.
          </p>
        </header>

        {/* Cursed Artifacts of the Abyss */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "THE DRAGON SLAYER",
              curse: "Raw Iron Greatsword",
              desc: "It was too big to be called a sword. Massive, thick, heavy, and far too rough. Indeed, it was like a heap of raw iron soaked in demon blood.",
            },
            {
              item: "THE SERRATED SAW CLEAVER",
              curse: "Trick Weapon Mechanism",
              desc: "One of the trick weapons of the workshop, widely used in the hunt to tear beast hide apart with serrated teeth when snapped extended.",
            },
            {
              item: "THE CRIMSON BEHELIT",
              curse: "Egg of the Perfect World",
              desc: "Scattered facial features shifting into tears of blood when summoned at the threshold of the deepest despair.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-[#120909] border border-[#8B0000]/40 space-y-2 hover:border-[#8B0000] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#8B0000] font-black uppercase block">
                {card.curse}
              </span>
              <h3 className="text-xl font-bold uppercase text-white">{card.item}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#8B0000]/40 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-black">
          <span>STRUGGLE, CONTEND, WRIGGLE! THAT ALONE IS THE DEFIANCE OF CASUALTY</span>
          <span>MAY THE GOOD BLOOD GUIDE YOUR WAY</span>
        </footer>
      </div>
    </div>
  );
};
