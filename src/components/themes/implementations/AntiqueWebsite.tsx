"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Feather, Bookmark, Compass } from "lucide-react";

interface AntiqueWebsiteProps {
  isStandalone?: boolean;
}

export const AntiqueWebsite: React.FC<AntiqueWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EDE4D0] text-[#2C241B] font-serif selection:bg-[#8C6D46] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#3B3124] text-[#EDE4D0] text-xs font-sans uppercase tracking-widest hover:bg-black transition-all shadow-md"
        >
          ← APPOSITORY // ANTIQUE
        </a>
      )}

      {/* Marbled Endpaper Wave Emulation */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,#D9CDAF_20%,transparent_21%),radial-gradient(circle_at_80%_70%,#D9CDAF_20%,transparent_21%)] bg-[size:48px_48px] opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-b-2 border-[#8C6D46]/40 pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#735738] block">
            ESTABLISHED MDCCXLVIII · EDINBURGH BOOKBINDERY
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#1F1912]">
            The Antiquarian Folio
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#544635] max-w-md mx-auto leading-relaxed">
            Hand-sewn signatures bound in Nigerian goatskin, twenty-two-karat gold leaf titling, deckle edges, and hand-combed Turkish marbled endpapers.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#F5EFE0] border border-[#8C6D46]/30 space-y-2 shadow-sm">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#735738]">SPECIFICATION I</span>
            <h3 className="font-serif text-lg text-[#1F1912]">Rag Paper</h3>
            <p className="text-xs font-sans text-[#544635] leading-relaxed">100% pure linen and cotton rag pulp sized with gelatin for archival longevity.</p>
          </div>
          <div className="p-6 bg-[#F5EFE0] border border-[#8C6D46]/30 space-y-2 shadow-sm">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#735738]">SPECIFICATION II</span>
            <h3 className="font-serif text-lg text-[#1F1912]">Gold Foil Tooling</h3>
            <p className="text-xs font-sans text-[#544635] leading-relaxed">Brass hand tools heated over gas flames impressing genuine gold leaf into leather.</p>
          </div>
          <div className="p-6 bg-[#F5EFE0] border border-[#8C6D46]/30 space-y-2 shadow-sm">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#735738]">SPECIFICATION III</span>
            <h3 className="font-serif text-lg text-[#1F1912]">Deckle Edge</h3>
            <p className="text-xs font-sans text-[#544635] leading-relaxed">Natural untrimmed feather edges formed where pulp seeped beneath the wooden mold.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
