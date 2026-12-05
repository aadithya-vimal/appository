"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BookOpen, Flame, Sparkles, Feather, Compass } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const DarkAcademiaLibraryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#110B08] text-[#EDE4DA] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="dark-academia" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Gothic library vaulting & leather-bound folios */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#5C3E28] rounded-none bg-[#1C120C] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#D4AF37] uppercase tracking-[0.3em] font-bold border-b border-[#5C3E28]/60 pb-3">
            <span>THE BODLEIAN LIBRARY // DUKE HUMFREY'S MEDIEVAL READING ROOM</span>
            <span className="text-neutral-400">OXFORD · AUTUMN TERM 1932</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Aged Parchment &amp;<br /><span className="text-[#D4AF37] not-italic font-normal">Greek Tragedies</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Heavy oak desks scarred by centuries of student pocketknives, tallow candles dripping wax over Homeric hexameter, damp tweed overcoats smelling of late November rain, and quiet obsession.
          </p>
        </header>

        {/* Scholarly Curricula & Relics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              subject: "ANCIENT GREEK PHILOLOGY",
              text: "Euripides' The Bacchae",
              desc: "Dissecting the ecstatic ritual madness of Dionysus in original fifth-century Attic Greek behind locked seminar doors.",
            },
            {
              subject: "BOTANICAL TOXICOLOGY",
              text: "Medieval Herbals & Nightshade",
              desc: "Hand-tinted woodcut folios documenting the medicinal and lethal properties of Belladonna and white hemlock seeds.",
            },
            {
              subject: "LATIN EPIGRAPHY",
              text: "Roman Funeral Inscriptions",
              desc: "Charcoal rubbings taken from decaying marble tombs in overgrown churchyards under gray English rain.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#160E09] border border-[#5C3E28] space-y-2 hover:border-[#D4AF37] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.subject}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.text}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="dark-academia" footerNote={"ET IN ARCADIA EGO // BEAUTY IS TERROR. WHATEVER WE CALL BEAUTIFUL, WE SHIVER BEFORE IT CURFEW CHIMES: 10:00 PM"} />
    </div>
  );
};
