"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CheckCircle2, Circle, MapPin, Sparkles, Award } from "lucide-react";

export const QuestUiWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeCategory, setActiveCategory] = useState<"MAIN" | "CONTRACTS" | "TREASURE">("CONTRACTS");

  return (
    <div className="relative min-h-screen w-full bg-[#18130E] text-[#EDE4DA] font-serif selection:bg-[#C59B27] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#C59B27] text-black text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // QUEST-JOURNAL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#523A26] rounded-2xl bg-[#231B14] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-mono text-[#C59B27] uppercase tracking-widest font-bold border-b border-[#3D2C1D] pb-3">
            <span>WITCHER CONTRACT NOTICES // VELEN &amp; NOVIGRAD NOTICE BOARD</span>
            <span>SUGGESTED LEVEL: 24 (SKULL RATED)</span>
          </div>

          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-white leading-none">
                Contract: The Beast<br />of White Orchard
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 font-sans mt-2">
                Bounty Posted by: Peter Saar Gwynleve, Nilfgaardian Garrison Commander
              </p>
            </div>

            <div className="text-right p-4 bg-[#1A140F] border border-[#523A26] rounded-xl space-y-1">
              <span className="text-[10px] font-mono text-[#C59B27] uppercase font-bold block">BOUNTY REWARD</span>
              <div className="text-2xl font-mono font-black text-amber-300">450 CROWNS</div>
              <div className="text-[10px] text-neutral-400 font-sans">+ 250 Experience Points</div>
            </div>
          </div>
        </header>

        {/* Quest Category Switcher */}
        <div className="flex gap-3 border-b border-[#3D2C1D] pb-4 text-xs font-sans uppercase tracking-wider font-bold">
          {(["MAIN", "CONTRACTS", "TREASURE"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeCategory === cat ? "bg-[#C59B27] text-black font-black" : "bg-[#231B14] text-neutral-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Active Quest Objective Steps */}
        <div className="border border-[#523A26] rounded-2xl bg-[#1F1711] p-6 space-y-4">
          <span className="text-xs font-mono text-[#C59B27] uppercase tracking-wider block font-bold border-b border-[#3D2C1D] pb-2">
            OBJECTIVE CHECKLIST
          </span>

          <div className="space-y-3 font-sans text-xs">
            <div className="flex items-center gap-3 text-neutral-500 line-through">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>Ask the village herbalist Tomira about buckthorn river weeds.</span>
            </div>
            <div className="flex items-center gap-3 text-neutral-500 line-through">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>Dive to the riverbed to harvest fresh buckthorn bait.</span>
            </div>
            <div className="flex items-center gap-3 text-white font-medium">
              <Circle className="w-5 h-5 text-[#C59B27] shrink-0 animate-pulse" />
              <span>Set the buckthorn trap in the ruined battlefield clearing. (Distance: 140 paces)</span>
            </div>
            <div className="flex items-center gap-3 text-neutral-400">
              <Circle className="w-5 h-5 text-neutral-600 shrink-0" />
              <span>Slay the royal Griffin and collect its head as proof of trophy.</span>
            </div>
          </div>
        </div>

        <footer className="border-t border-[#3D2C1D] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>JOURNAL ENTRY CODEX V3 // AUTOMATIC QUEST LOG ARCHIVE</span>
          <span>PRESS [J] KEY TO ACCESS ALL ADVENTURE LOGS</span>
        </footer>
      </div>
    </div>
  );
};
