"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Eye, Sparkles } from "lucide-react";

export const ExpressionistWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#120E0A] text-[#F0E6D2] font-serif selection:bg-[#B3261E] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#B3261E] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md rotate-[-3deg]"
        >
          ← APPOSITORY // EXPRESSIONIST
        </a>
      )}

      {/* Raw emotional gouache texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#F0E6D2] bg-[#1E1711] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#B3261E] relative rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#E5C158] uppercase tracking-[0.3em] font-black border-b border-[#F0E6D2]/30 pb-3">
            <span>DER BLAUE REITER &amp; DIE BRÜCKE // DRESDEN · 1905</span>
            <span>FEVERISH SOUL CANVAS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-white drop-shadow-[5px_5px_0px_#B3261E] leading-none">
            Raw Agony &amp;<br /><span className="text-[#E5C158]">Ecstasy</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#D4C5AD] max-w-xl leading-relaxed font-sans font-bold">
            Fierce woodcut gouges, feverish cadmium hues, subjective psychological torment, and the raw emotional scream of the human spirit.
          </p>
        </header>

        {/* Expressionist Woodcut Portfolios */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              movement: "DIE BRÜCKE // WOODCUT",
              title: "Street Scene in Berlin",
              desc: "Sharp, predatory figures tilted like razor blades against a sulfur-yellow night sky, capturing modern alienation.",
            },
            {
              movement: "DER BLAUE REITER",
              title: "The Blue Rider Motif",
              desc: "Spiritual transcendence seeking the inner sound of color, painting blue stallions racing across emerald valleys.",
            },
            {
              movement: "WIEN SECESSION // SCHIELE",
              title: "Contorted Anatomies",
              desc: "Gouache and black crayon tracing trembling, angular human nervous systems exposed with uncompromising intimacy.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 bg-[#1A140F] border-2 border-[#F0E6D2] space-y-2 shadow-[6px_6px_0px_#000] ${
                i === 0 ? "rotate-[-1deg]" : i === 1 ? "rotate-[1.5deg]" : "rotate-[-1deg]"
              }`}
            >
              <span className="text-[10px] font-mono text-[#E5C158] font-black uppercase block">
                {item.movement}
              </span>
              <h3 className="text-xl font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-[#D4C5AD] leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#F0E6D2]/30 pt-4 flex flex-wrap justify-between text-xs font-mono text-[#D4C5AD] uppercase tracking-widest font-black">
          <span>KANDINSKY, MARC, KIRCHNER, SCHIELE</span>
          <span>ART AS THE EXTERIORIZATION OF INNER TURMOIL</span>
        </footer>
      </div>
    </div>
  );
};
