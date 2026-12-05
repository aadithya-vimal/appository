"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, ShieldAlert, Zap } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const PunkDesignWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#E5E5E5] text-black font-mono selection:bg-[#FFF000] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="punk-design" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Xerox toner grit and torn paper */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-[#FFF000] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#000000] relative rotate-[-1deg]">
          <div className="flex justify-between items-center text-xs text-black uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>JAMIE REID // SEX PISTOLS ANARCHY IN THE U.K. · 1977</span>
            <span className="text-[#FF007F]">GOD SAVE THE QUEEN</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-black leading-none">
            <span className="bg-black text-white px-2 inline-block -rotate-2">RANSOM</span><br />
            <span className="bg-[#FF007F] text-white px-2 inline-block rotate-1 mt-2">NOTE 77</span>
          </h1>

          <p className="text-xs sm:text-sm text-black max-w-xl leading-relaxed font-bold">
            Clipping letters out of tabloid newspapers, safety pins pierced through Cecil Beaton royal portraits, cheap office Xerox machines, and raw DIY working-class fury.
          </p>
        </header>

        {/* Punk DIY Fanzine Manifestos */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              manifesto: "SNIFFIN' GLUE ZINE // 1976",
              title: "Here's Three Chords, Now Form a Band",
              desc: "Mark P's handwritten photocopied fanzine produced for pennies in South London documenting the raw 100 Club punk underground.",
            },
            {
              manifesto: "JAMIE REID SUBVERSIONS",
              title: "Silver Safety Pin Iconography",
              desc: "Ripping apart corporate record company marketing through Situationist détournement, stickers, and pasted newsprint collage.",
            },
            {
              manifesto: "CRASS RECORDS STENCIL",
              title: "Spray-Painted Militant Anarchy",
              desc: "Monochrome black-and-white stencil spray graphics and anti-war broadsheet album gatefolds sold at cost price.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 bg-white border-4 border-black space-y-2 shadow-[6px_6px_0px_#000000] ${
                i === 0 ? "rotate-[-2deg]" : i === 1 ? "rotate-[1.5deg]" : "rotate-[-1deg]"
              }`}
            >
              <span className="text-[10px] text-[#FF007F] font-black uppercase block">
                {item.manifesto}
              </span>
              <h3 className="text-lg font-black uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-800 leading-relaxed font-bold">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="punk-design" footerNote={"NO FUTURE FOR YOU // RAW DIY INDEPENDENCE PRINTED ON CHEAP PHOTOCOPIERS AT MIDNIGHT"} />
    </div>
  );
};
