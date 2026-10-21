"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Compass, Shield, Award } from "lucide-react";

export const MuseumWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF8F5] text-[#1B222C] font-serif selection:bg-[#C5A059] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#0C131F] text-[#C5A059] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#C5A059] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // CURATORIAL-MUSEUM
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-b-2 border-[#C5A059] pb-8 space-y-4">
          <div className="flex justify-between items-center text-xs font-sans text-[#C5A059] uppercase tracking-[0.3em] font-bold">
            <span>THE NATIONAL ARCHIVAL MUSEUM // DEPARTMENT OF ANTIQUITIES</span>
            <span className="text-neutral-500">ACCESSION CAT: DEPT-ANTIQ-2026</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-normal tracking-tight text-[#0C131F]">
            The Permanent Collection
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans">
            Preserving human material culture through millennia: climate-controlled vitrines, non-invasive spectrometry conservation, and public scholarly curation.
          </p>
        </header>

        {/* Curatorial Masterpieces */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              cat: "ACCESSION NO. 1884.22",
              title: "Hellenistic Bronze Hydria",
              dating: "Attica · circa 340 BCE",
              desc: "Three-handled ceremonial water vessel cast using the lost-wax technique, featuring relief figures of Dionysus and Ariadne.",
            },
            {
              cat: "ACCESSION NO. 1912.04",
              title: "Illuminated Book of Hours",
              dating: "Bruges, Flanders · 1475 CE",
              desc: "Gold-leaf tempera miniatures on fine calf vellum parchment, preserved in micro-climatic nitrogen-purged display cases.",
            },
            {
              cat: "ACCESSION NO. 1968.91",
              title: "Song Dynasty Celadon Bowl",
              dating: "Longquan Kiln · 1180 CE",
              desc: "Porcelain with jade-green iron reduction glaze fired in dragon climbing kilns, demonstrating refined Southern Song minimalism.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E0DACE] space-y-3 shadow-sm hover:border-[#C5A059] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#C5A059] font-bold uppercase block">
                {item.cat}
              </span>
              <h3 className="text-xl font-normal text-[#0C131F]">{item.title}</h3>
              <div className="text-xs font-sans text-neutral-500 italic">{item.dating}</div>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans pt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E0DACE] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest">
          <span>ENVIRONMENTAL CONTROL: 20°C ± 1°C · 50% RELATIVE HUMIDITY</span>
          <span>SCHOLARLY ACCESS &amp; RESEARCH ARCHIVES OPEN TO PUBLIC</span>
        </footer>
      </div>
    </div>
  );
};
