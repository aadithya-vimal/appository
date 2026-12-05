"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, MapPin, Calendar } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ExhibitionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#111111] text-[#F5F5F5] font-sans selection:bg-[#FFE600] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="exhibition" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FFE600] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#FFE600]">
          <div className="flex justify-between items-center text-xs font-mono text-[#FFE600] uppercase tracking-[0.3em] font-black border-b border-[#FFE600]/40 pb-3">
            <span>60TH INTERNATIONAL ART EXHIBITION // LA BIENNALE DI VENEZIA</span>
            <span>ARSENALE &amp; GIARDINI</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Foreigners<br /><span className="text-[#FFE600]">Everywhere</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-mono">
            Stranieri Ovunque: 331 artists representing 88 national pavilions across the Venetian lagoon, confronting displacement, migration, indigenous knowledge, and global diasporas.
          </p>
        </header>

        {/* National Pavilions */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              pavilion: "BRAZILIAN PAVILION",
              title: "Ka'a Pûera: We Are Walking Birds",
              desc: "First indigenous-curated pavilion exploring memory, agricultural resistance, and forest sovereignty through Tupinambá sacred mantles.",
            },
            {
              pavilion: "BRITISH PAVILION",
              title: "Listening Across the Lagoon",
              desc: "Site-specific spatial sound installation transforming the historic Giardini neoclassic pavilion into an acoustic resonant chamber.",
            },
            {
              pavilion: "CENTRAL ARSENALE",
              title: "Nucleo Storico: Global Modernisms",
              desc: "Archival survey of 20th-century modernisms across Latin America, Africa, the Middle East, and South Asia.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#1A1A1A] border-2 border-neutral-700 space-y-2 hover:border-[#FFE600] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#FFE600] font-black uppercase block">
                {item.pavilion}
              </span>
              <h3 className="text-lg font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="exhibition" footerNote={"GOLDEN LION AWARD CEREMONY · MAY 2026 CURATED BY ADRIANO PEDROSA"} />
    </div>
  );
};
