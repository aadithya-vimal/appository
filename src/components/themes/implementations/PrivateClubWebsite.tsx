"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Key, Shield, Clock, BookOpen } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const PrivateClubWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#121A15] text-[#E8EFEA] font-serif selection:bg-[#C2A368] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="private-club" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b border-[#2C3B32] pb-10 space-y-4 text-center">
          <div className="w-12 h-12 mx-auto rounded-full border border-[#C2A368] flex items-center justify-center text-[#C2A368] mb-2">
            <Key className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#C2A368] block">
            ST. JAMES'S · FOUNDED 1884 · PROPRIETARY MEMBERS ONLY
          </span>
          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-white">
            The Carlton Society
          </h1>
          <p className="text-xs font-sans text-neutral-400 uppercase tracking-[0.25em] max-w-md mx-auto leading-relaxed">
            By Introduction &amp; Secondment Only · Formal Dress Required After 18:00
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              space: "The Library & Humidor",
              detail: "8,000 Volume Archive",
              desc: "Rare constitutional treatises, pre-embargo Havana vitolas, and silence strictly enforced.",
            },
            {
              space: "The Long Bar",
              detail: "Single Cask Reserve",
              desc: "Unchillfiltered Speyside malts bottled exclusively for Society members since 1928.",
            },
            {
              space: "Private Chambers",
              detail: "Twelve Bedrooms",
              desc: "Reserved for reciprocal members visiting Westminster on parliamentary session dates.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#1A2620] border border-[#2C3B32] space-y-3">
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#C2A368]">
                {item.detail}
              </span>
              <h3 className="text-2xl font-light italic text-white">{item.space}</h3>
              <p className="text-xs font-sans text-neutral-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#2C3B32] pt-8 flex flex-wrap justify-between items-center text-xs font-sans text-neutral-400 uppercase tracking-widest">
          <span>Candidate Waiting List: 4 Years</span>
          <span>Telephone: +44 (0)20 7930 4812</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="private-club" />
    </div>
  );
};
