"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Play, Sparkles, Volume2, Camera } from "lucide-react";

export const RunwayCoutureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [currentLook, setCurrentLook] = useState("LOOK #24");

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-white font-sans selection:bg-[#FFD700] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FFD700] text-black text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(255,215,0,0.5)]"
        >
          ← APPOSITORY // RUNWAY-CATWALK
        </a>
      )}

      {/* Catwalk perspective runway line */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-neutral-800 bg-[#0F0F0F] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#FFD700] uppercase tracking-[0.3em] font-bold border-b border-neutral-800 pb-3">
            <span>GRAND PALAIS PARIS // HAUTE COUTURE DÉFILÉ LIVE</span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              LIVE CATWALK FEED
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Spring/Summer<br /><span className="text-[#FFD700]">Couture</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-light">
            Eighty meters of polished black lacquer catwalk, 20,000 watts of surgical white spotlights, driving 126 BPM minimal techno soundtrack, and front-row editors observing look by look.
          </p>
        </header>

        {/* Live Look Order Feed */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { look: "LOOK 01", model: "Vittoria Ceretti", item: "Sculpted Metal Bodice" },
            { look: "LOOK 12", model: "Imaan Hammam", item: "Feathered Train Cape" },
            { look: "LOOK 24", model: "Mona Tougaard", item: "Liquid Silver Lamé" },
            { look: "LOOK 38", model: "Paloma Elsesser", item: "Draped Velvet Column" },
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => setCurrentLook(item.look)}
              className={`p-5 rounded-none text-left border-2 space-y-1 transition-colors ${
                currentLook === item.look ? "border-[#FFD700] bg-[#1A1A1A]" : "border-neutral-800 bg-[#0F0F0F] hover:border-neutral-600"
              }`}
            >
              <span className="text-[10px] font-mono text-[#FFD700] uppercase tracking-wider block font-bold">
                {item.look}
              </span>
              <div className="text-base font-bold text-white uppercase">{item.item}</div>
              <div className="text-[11px] text-neutral-400 font-light">{item.model}</div>
            </button>
          ))}
        </div>

        {/* Runway Stage Architecture */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Polished Lacquer Catwalk",
              desc: "Seamless jet-black mirrored floor reflecting models' strides and dramatic sweeping fabric hems with razor-sharp symmetry.",
            },
            {
              title: "Kollmorgen Lighting Truss",
              desc: "1,200 individual adjustable LED framing projectors color-balanced precisely to 5600K daylight for accurate 8K video capture.",
            },
            {
              title: "Backstage Choreography",
              desc: "Thirty dressers, seamstresses with emergency needles, and call-sheet directors queuing models at 15-second intervals.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0F0F0F] border border-neutral-800 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>RUNWAY SHOW DURATION: 14 MINUTES · 42 LOOKS</span>
          <span>CREATIVE DIRECTION &amp; SOUNDTRACK BY HAUTE ATELIER</span>
        </footer>
      </div>
    </div>
  );
};
