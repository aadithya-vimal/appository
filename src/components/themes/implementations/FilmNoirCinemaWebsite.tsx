"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Film, Eye, Compass, Shield } from "lucide-react";

export const FilmNoirCinemaWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0C] text-[#D4D4D8] font-serif selection:bg-[#991B1B] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#991B1B] text-white text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // VENETIAN-NOIR
        </a>
      )}

      {/* Venetian blind shadow slats overlay */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-neutral-800 bg-[#121216] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-400 uppercase tracking-[0.3em] font-bold border-b border-neutral-800 pb-3">
            <span>WARNER BROS. PICTURES // DIRECTED BY JOHN HUSTON · 1941</span>
            <span className="text-[#991B1B]">"THE STUFF THAT DREAMS ARE MADE OF"</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Venetian Blinds &amp;<br /><span className="text-neutral-400 not-italic font-normal">Rain-Slicked Asphalt</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
            Sam Spade's office at 2:00 AM, neon bar signs reflecting across wet pavement, a femme fatale walking through the door, cigarette smoke rising through harsh venetian blind shadows.
          </p>
        </header>

        {/* Noir Detective File Dossiers */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              casefile: "CASE FILE #104 // SPADE & ARCHER",
              subject: "The Black Bird Statuette",
              desc: "A foot-high lead bird crusted with black enamel, supposedly concealing thousands of gold florins and priceless gems beneath.",
            },
            {
              casefile: "CHIAROSCURO LIGHTING",
              subject: "Low-Key Venetian Slat Shadows",
              desc: "Single hard tungsten key light cutting through slatted window blinds, carving sharp diagonal prison-bar stripes across the detective's trenchcoat.",
            },
            {
              casefile: "THE FEMME FATALE",
              subject: "Brigid O'Shaughnessy",
              desc: "A web of intoxicating fabrications spun by a desperate woman who lies even when the truth would serve her better.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#141418] border border-neutral-800 space-y-2 hover:border-neutral-500 transition-colors"
            >
              <span className="text-[10px] font-mono text-[#991B1B] uppercase tracking-wider block font-bold">
                {item.casefile}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.subject}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>CINEMATOGRAPHY: ARTHUR EDESON A.S.C. // 35MM NITROCELLULOSE</span>
          <span>WHEN A MAN'S PARTNER IS KILLED, HE'S SUPPOSED TO DO SOMETHING ABOUT IT</span>
        </footer>
      </div>
    </div>
  );
};
