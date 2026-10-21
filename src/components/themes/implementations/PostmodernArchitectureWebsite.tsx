"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Columns, Sparkles, Building, Box } from "lucide-react";

export const PostmodernArchitectureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFF5EB] text-[#222222] font-serif selection:bg-[#E07A5F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E07A5F] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#3D405B] transition-all shadow-md"
        >
          ← APPOSITORY // POSTMODERN-ARCH
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#3D405B] rounded-3xl bg-[#81B29A] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#E07A5F] relative">
          <div className="flex justify-between items-center text-xs font-sans text-[#3D405B] uppercase tracking-[0.3em] font-black border-b-2 border-[#3D405B]/30 pb-3">
            <span>CHARLES MOORE // PIAZZA D'ITALIA NEW ORLEANS</span>
            <span>CHIPPENDALE CREST · 1978</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black italic tracking-tight text-white drop-shadow-[3px_3px_0px_#3D405B] leading-none">
            Ionic Neon &amp;<br />Chippendale
          </h1>

          <p className="text-xs sm:text-sm text-[#222222] max-w-xl leading-relaxed font-sans font-bold">
            Piazza d'Italia neon-lit Doric columns, Philip Johnson's AT&T Chippendale broken pediment crown, Michael Graves Disney caryatids, and joyful architectural irony.
          </p>
        </header>

        {/* Famous Postmodern Buildings */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              site: "PIAZZA D'ITALIA",
              architect: "Charles Moore · 1978",
              desc: "Concentric circular paving representing the boot of Italy, flanked by neon-lit stainless steel classical capitals that spray water.",
            },
            {
              site: "AT&T / 550 MADISON",
              architect: "Philip Johnson · 1984",
              desc: "Manhattan pink granite skyscraper topped with a monumental 30-foot open ornamental Chippendale furniture pediment.",
            },
            {
              site: "NEUE STAATSGALERIE",
              architect: "James Stirling · 1984",
              desc: "Stuttgart museum combining classical travertine stonework with screaming neon-green handrails and oversized pink columns.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border-3 border-[#3D405B] space-y-2 shadow-[6px_6px_0px_#F4F1DE]"
            >
              <span className="text-[10px] font-sans text-[#E07A5F] font-black uppercase block">
                {item.architect}
              </span>
              <h3 className="text-lg font-black italic text-[#3D405B]">{item.site}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#3D405B] pt-6 flex flex-wrap justify-between text-xs font-sans text-[#3D405B] uppercase tracking-widest font-black">
          <span>THE DEATH OF MODERN ARCHITECTURE // PRUITT-IGOE 1972</span>
          <span>LONG LIVE HISTORICAL WIT &amp; IRONY</span>
        </footer>
      </div>
    </div>
  );
};
