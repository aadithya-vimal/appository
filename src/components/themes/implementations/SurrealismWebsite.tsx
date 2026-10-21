"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Moon, Compass, Sparkles } from "lucide-react";

export const SurrealismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0D1A30] text-[#E8F1F5] font-serif selection:bg-[#E59866] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E59866] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // SURREALIST-DREAM
        </a>
      )}

      {/* Dream twilight horizon */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#34495E] rounded-3xl bg-[#152542]/80 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-sans text-[#E59866] uppercase tracking-[0.3em] font-bold border-b border-[#34495E]/60 pb-3">
            <span>ANDRÉ BRETON SURREALIST MANIFESTO 1924 // PSYCHIC AUTOMATISM</span>
            <span className="text-[#5DADE2]">"CECI N'EST PAS UNE PIPE"</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white leading-none">
            Melting Time &amp;<br /><span className="text-[#E59866]">Dream Logic</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Soft pocket watches draped over barren olive branches, green apples hovering before bowler-hatted gentlemen, endless melancholic Roman arcades, and pure subconscious truth.
          </p>
        </header>

        {/* Surrealist Enigmas */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              artist: "SALVADOR DALÍ · 1931",
              title: "The Persistence of Memory",
              desc: "Camembert cheese melting in the Catalan sun reimagined as limp chronometer dials under attack by swarming ants.",
            },
            {
              artist: "RENÉ MAGRITTE · 1929",
              title: "The Treachery of Images",
              desc: "A meticulously rendered briar pipe underscored by the iron-clad semiotic reminder that the representation is never the object itself.",
            },
            {
              artist: "GIORGIO DE CHIRICO · 1914",
              title: "The Mystery and Melancholy of a Street",
              desc: "Deep late-afternoon razor shadows stretching across deserted Italian piazza arcades toward an approaching silhouette with a hoop.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#1A2E50] border border-[#34495E] space-y-2 shadow-lg hover:border-[#E59866] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#5DADE2] uppercase tracking-wider block font-bold">
                {item.artist}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#34495E] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>THE RESOLUTION OF DREAM AND REALITY INTO SURREALITY</span>
          <span>BEYOND THE REIGN OF WAKING LOGIC</span>
        </footer>
      </div>
    </div>
  );
};
