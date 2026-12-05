"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Moon, Sparkles, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ClassicFantasyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4EDE1] text-[#2C241D] font-serif selection:bg-[#2D5A30] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="fantasy" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#C99700] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#2D5A30] uppercase tracking-[0.3em] font-bold">
            <span>IMLADRIS // THE LAST HOMELY HOUSE EAST OF THE SEA</span>
            <span className="text-[#C99700]">MOON-RUNES VISIBLE TONIGHT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#2C241D] leading-none">
            Mithril Mail &amp;<br /><span className="text-[#2D5A30] font-normal">Mallorn Leaves</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Silver water cascading down waterfalls into wooded valleys, ancient Tengwar elven histories written on calf vellum, waybread wrapped in green leaves, and the fellowship gathered in council.
          </p>
        </header>

        {/* Relics of Middle-earth */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              relic: "THE MITHRIL COAT",
              origin: "Forged in Khazad-dûm",
              desc: "Light as a feather and harder than dragon scale, woven of interlocking links of true-silver that no orc blade can pierce.",
            },
            {
              relic: "LEMBAS WAYBREAD",
              origin: "Blessed by the Lady of Lórien",
              desc: "One cake of thin, sweet leaf-wrapped bread sustaining a traveler for a whole day of vigorous marching through wilderness.",
            },
            {
              relic: "THE PHIAL OF GALADRIEL",
              origin: "Light of Eärendil's Star",
              desc: "A small crystal vessel holding the pure living starlight caught in the mirrored waters of Lothlórien to illuminate dark places.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#DDD3C2] space-y-2 shadow-sm hover:border-[#2D5A30] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#C99700] uppercase tracking-wider block font-bold">
                {item.origin}
              </span>
              <h3 className="text-xl font-normal italic text-[#2C241D]">{item.relic}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="fantasy" footerNote={"THE ROAD GOES EVER ON AND ON // OUT FROM THE DOOR WHERE IT BEGAN NOT ALL THOSE WHO WANDER ARE LOST"} />
    </div>
  );
};
