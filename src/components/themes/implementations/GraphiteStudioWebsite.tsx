"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Edit3, Compass, Layers, Sliders } from "lucide-react";

export const GraphiteStudioWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedLead, setSelectedLead] = useState("4B (VERY SOFT)");

  return (
    <div className="relative min-h-screen w-full bg-[#1C1D21] text-[#E1E4EA] font-mono selection:bg-[#4E525C] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#4E525C] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // STAEDTLER-LEAD
        </a>
      )}

      {/* Carbon luster metallic texture */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#3E424B] bg-[#25272D] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#9DA3B0] uppercase tracking-[0.3em] font-black border-b border-[#3E424B] pb-3">
            <span>ARCHITECTURAL DRAFTING // STAEDTLER MARS 780 LEAD HOLDER</span>
            <span className="text-white">CORE: 2.0MM GRAPHITE PENCIL</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Graphite Luster &amp;<br /><span className="text-[#9DA3B0]">Lead Hardness</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Pure crystalline carbon flakes sliding across heavy vellum drafting paper, cross-hatching tonal density scales from 9H diamond-hard to 9B deep velvety black, and silver metallic sheen.
          </p>
        </header>

        {/* Lead Hardness Swatch Scale */}
        <div className="border border-[#3E424B] rounded-2xl bg-[#202227] p-6 space-y-4">
          <div className="flex justify-between items-center text-xs font-bold uppercase text-[#9DA3B0] border-b border-neutral-800 pb-2">
            <span>GRAPHITE HARDNESS SPECTRUM</span>
            <span>CURRENTLY SELECTED: {selectedLead}</span>
          </div>

          <div className={`grid gap-3 ${isMobileView ? "grid-cols-2" : "grid-cols-5"}`}>
            {[
              { grade: "4H", shade: "bg-[#7A7E87]", feel: "Extremely Hard", desc: "Precision hairline layout guides that erase without smudging." },
              { grade: "2H", shade: "bg-[#5D616B]", feel: "Hard Drafting", desc: "Standard dimension lines and lettering guidelines." },
              { grade: "HB", shade: "bg-[#454850]", feel: "Balanced Neutral", desc: "The universal writing core standard; equal clay and carbon." },
              { grade: "2B", shade: "bg-[#33363D]", feel: "Soft & Dark", desc: "Rich line weight for final visible architectural floor plan edges." },
              { grade: "4B", shade: "bg-[#1E2024]", feel: "Deep Carbon", desc: "Dense velvety shadows with distinct metallic specular reflection." },
            ].map((lead, i) => (
              <button
                key={i}
                onClick={() => setSelectedLead(`${lead.grade} (${lead.feel})`)}
                className="p-4 bg-[#25272D] border border-neutral-700 rounded-xl text-left space-y-2 hover:border-white transition-colors"
              >
                <div className={`h-8 rounded ${lead.shade} shadow-inner`} />
                <div className="text-base font-black text-white">{lead.grade}</div>
                <div className="text-[10px] text-neutral-400 font-sans">{lead.feel}</div>
              </button>
            ))}
          </div>
        </div>

        <footer className="border-t border-[#3E424B] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>MINED FROM BORROWDALE CUMBRIA GRAPHITE SEAMS</span>
          <span>CRYSTALLINE CARBON ALLOTROPE STRUCTURE</span>
        </footer>
      </div>
    </div>
  );
};
