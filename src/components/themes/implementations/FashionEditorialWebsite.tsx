"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Camera, Compass, Award } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const FashionEditorialWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#0A0A0A] font-serif selection:bg-black selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="fashion-editorial" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-6 pt-8 border-b-2 border-black pb-12 text-center">
          <div className="flex justify-between items-center text-[10px] font-sans text-neutral-500 uppercase tracking-[0.4em]">
            <span>OCTOBER ISSUE // AUTUMN/WINTER COUTURE</span>
            <span>PHOTOGRAPHY: MERT &amp; MARCUS</span>
          </div>

          <h1 className="text-6xl sm:text-9xl font-extralight tracking-tight text-black leading-none italic">
            Silhouettes<br /><span className="font-normal not-italic">in Noir</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed font-sans font-light">
            Architectural sculpted silk taffeta, dramatic wide-brim felt millinery, raking shadow illumination, and the uncompromising visual elegance of modern editorial portraiture.
          </p>
        </header>

        {/* Campaign Looks Editorial Spread */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              look: "LOOK 01 // BALENCIAGA ARCHIVE",
              piece: "Structured Cocoon Coat",
              credits: "Model: Anok Yai · Styling: Lotta Volkova",
              desc: "Heavy double-faced wool crepe cut with curved elliptical back volume hovering away from the spine.",
            },
            {
              look: "LOOK 02 // MAISON MARGIELA ARTISANAL",
              piece: "Pleated Tulle Corsetry",
              credits: "Model: Mona Tougaard · Make-up: Pat McGrath",
              desc: "Degraded gossamer silk organza layered over an hourglass boned whalebone cage, reflecting dim lantern light.",
            },
            {
              look: "LOOK 03 // YOHJI YAMAMOTO HOMME",
              piece: "Draped Gabardine Greatcoat",
              credits: "Model: Sora Choi · Hair: Guido Palau",
              desc: "Asymmetrical flowing matte black wool gabardine trailing behind the striding figure like an ink stroke on parchment.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-3">
              <div className="h-72 bg-neutral-100 border border-neutral-200 flex items-center justify-center font-sans text-xs text-neutral-400">
                [ EDITORIAL CAMPAIGN PLATE ]
              </div>
              <span className="text-[10px] font-sans text-neutral-400 font-bold uppercase tracking-wider block">
                {item.look}
              </span>
              <h3 className="text-xl font-normal italic text-black">{item.piece}</h3>
              <div className="text-[11px] font-sans text-neutral-500">{item.credits}</div>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="fashion-editorial" footerNote={"PARIS HAUTE COUTURE FASHION WEEK EDITION PRINTED ON 200 GSM HEAVYWEIGHT MATTE COATED STOCK"} />
    </div>
  );
};
