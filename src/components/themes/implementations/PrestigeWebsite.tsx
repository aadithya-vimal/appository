"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Award, BookMarked, Landmark, Scroll } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const PrestigeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#0E0B14] text-[#EFEAF6] font-serif selection:bg-[#B388FF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="prestige" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-4 border-b border-purple-900/40 pb-12">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/40 flex items-center justify-center text-[#E5A93C] mb-4">
            <Landmark className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#E5A93C] block">
            THE CHANCELLOR'S FELLOWSHIP · ANNO DOMINI MDCCXCIV
          </span>
          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white">
            Honoris Causa
          </h1>
          <p className="text-xs font-sans text-purple-200/60 uppercase tracking-[0.3em] max-w-md mx-auto leading-relaxed">
            Perpetual Endowment for Philosophical &amp; Mathematical Distinction
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              chair: "Lucasian Chair",
              holder: "Prof. Alistair Finch, FRS",
              field: "Quantum Gravitational Topology",
              citation: "In recognition of seminal contributions to topological defect theory in primordial metrics.",
            },
            {
              chair: "Savilian Chair",
              holder: "Dr. Genevieve Moreau",
              field: "Arithmetic Algebraic Geometry",
              citation: "For breakthroughs establishing the non-abelian reciprocity theorem over modular varieties.",
            },
            {
              chair: "Regius Professorship",
              holder: "Lord Julian Strathmore",
              field: "Jurisprudence & Natural Law",
              citation: "Author of the definitive eleven-volume treatise on international treaty obligations and sovereignty.",
            },
          ].map((c, i) => (
            <div key={i} className="p-6 rounded-2xl bg-purple-950/20 border border-purple-900/30 space-y-3">
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#E5A93C]">
                {c.chair}
              </span>
              <h3 className="text-xl font-light italic text-white">{c.holder}</h3>
              <div className="text-xs font-sans text-purple-300 font-medium">{c.field}</div>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed pt-2">{c.citation}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-purple-900/40 pt-8 flex flex-wrap justify-between items-center text-xs font-sans text-purple-300/60 uppercase tracking-widest">
          <span>Endowment Reserve: £1.42 Billion</span>
          <span>Charter Signed: King George III</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="prestige" />
    </div>
  );
};
