"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Scissors, Layers, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CollagePaperTornWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EFE9DC] text-[#241E18] font-serif selection:bg-[#D97706] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="collage-paper" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Torn deckle paper fibers and masking tape */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#241E18] bg-[#FAF6EE] p-8 sm:p-14 space-y-6 shadow-[8px_8px_0px_#241E18] relative rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#D97706] uppercase tracking-[0.3em] font-black border-b-2 border-[#241E18] pb-3">
            <span>DADAIST DECOUPAGE ATELIER // TORN COTTON FIBERS &amp; EPHEMERA</span>
            <span className="text-[#241E18]">MASKING TAPE RESIDUE</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-[#241E18] leading-none">
            Torn Fibers &amp;<br /><span className="text-[#D97706] italic font-serif">Aged Newsprint</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Ripped edges exposing white raw paper pulp, transit tram stubs glued over 19th-century German encyclopedias, semi-transparent strips of amber drafting tape, and the poetry of the discarded.
          </p>
        </header>

        {/* Layered Collage Scraps */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              scrap: "SCRAP 01 // HANNOVER TRAM TICKET",
              origin: "Dated October 14, 1921",
              desc: "A red hole punched clean through the center, diagonal tears across the timetable exposing underlying gothic fraktur print.",
            },
            {
              scrap: "SCRAP 02 // BOTANICAL FERNS",
              origin: "Lithographic Herbarium Plate",
              desc: "Delicate green fern fronds torn by hand with ragged cotton deckle fringes, adhered with wheat starch paste.",
            },
            {
              scrap: "SCRAP 03 // AMBER CREPE TAPE",
              origin: "Industrial Drafting Tape",
              desc: "Yellowed adhesive strips holding disparate ephemera fragments in place, leaving glossy amber shadows behind.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#FAF6EE] border-2 border-[#241E18] space-y-2 shadow-[4px_4px_0px_#241E18] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <span className="text-[10px] font-mono text-[#D97706] uppercase tracking-wider block font-bold">
                {item.origin}
              </span>
              <h3 className="text-base font-bold uppercase text-[#241E18]">{item.scrap}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="collage-paper" footerNote={"MERZBAU ARCHIVAL SPECIFICATION // KURT SCHWITTERS AESTHETICS CREATING ART OUT OF RESIDUAL DAILY TRASH"} />
    </div>
  );
};
