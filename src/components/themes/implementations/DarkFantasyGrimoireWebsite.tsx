"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Eye, Skull, Sparkles } from "lucide-react";

export const DarkFantasyGrimoireWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080406] text-[#DDD0C2] font-serif selection:bg-[#7E22CE] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#7E22CE] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(126,34,206,0.7)]"
        >
          ← APPOSITORY // GOETIA-SIGIL
        </a>
      )}

      {/* Occult summoning sigil background glow */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#581C87] bg-[#120814] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#A855F7] uppercase tracking-[0.3em] font-black border-b border-[#581C87]/50 pb-3">
            <span>ARS GOETIA FORBIDDEN FOLIO // 72 DEMONIC SEAL SIGILS</span>
            <span className="text-red-500">BOUND IN BLACKENED LEATHER</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white leading-none">
            Forbidden Sigils &amp;<br /><span className="text-[#A855F7]">Blood Oaths</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Geometric pentagram circles inscribed with cinnabar ink on scorched calf vellum, summoning seventy-two legion princes, unholy pacts sealed at midnight crossroads, and eldritch transmutation.
          </p>
        </header>

        {/* Demonic Spirit Manifestations */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              spirit: "KING BAEL // FIRST SPIRIT",
              sigil: "To Rule the Eastern Legions",
              desc: "Appears with three heads: the first like a toad, the second like a man, the third like a cat. He grants wisdom and the art of becoming invisible.",
            },
            {
              spirit: "DUKE AGARES // SECOND SPIRIT",
              sigil: "To Make the Runaways Return",
              desc: "Carrying a goshawk upon his fist and riding upon a crocodile. He teaches all tongues and destroys spiritual dignities.",
            },
            {
              spirit: "PRINCE VASSAGO // THIRD SPIRIT",
              sigil: "To Declare Things Past & Future",
              desc: "A spirit of good nature declaring things that are to come and discovering all lost or hidden treasures buried in earth.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-6 bg-[#100612] border border-[#581C87]/60 space-y-2 hover:border-[#A855F7] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#A855F7] uppercase tracking-wider block font-bold">
                {card.sigil}
              </span>
              <h3 className="text-lg font-normal italic text-white">{card.spirit}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#581C87]/60 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE LESSER KEY OF SOLOMON // CLAVICULA SALOMONIS REGIS</span>
          <span>ENTER THE CIRCLE AT YOUR OWN PERIL</span>
        </footer>
      </div>
    </div>
  );
};
