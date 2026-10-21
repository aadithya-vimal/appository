"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Flame, Heart, Sun } from "lucide-react";

export const KitschWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1A002A] text-[#FFE5EC] font-serif selection:bg-[#FF006E] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF006E] to-[#FFBE0B] text-black text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:opacity-90 transition-all shadow-[0_0_15px_rgba(255,0,110,0.6)]"
        >
          ← APPOSITORY // TIKI-KITSCH
        </a>
      )}

      {/* Glitter tinsel glow */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FF006E] rounded-3xl bg-[#2A0845] p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#FFBE0B] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-sans text-[#FFBE0B] uppercase tracking-[0.3em] font-black border-b-2 border-[#FF006E]/40 pb-3">
            <span>ROADSIDE ATTRACTION // ROUTE 66 SOUVENIR EMPORIUM</span>
            <span>VELVET &amp; NEON</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase italic tracking-tight bg-gradient-to-r from-[#FFBE0B] via-[#FF006E] to-[#00F5D4] bg-clip-text text-transparent drop-shadow-[3px_3px_0px_#000]">
            Glorious Kitsch!
          </h1>

          <p className="text-xs sm:text-sm text-pink-200 max-w-xl leading-relaxed font-sans font-bold">
            Pink plastic lawn flamingos, black velvet paintings, wax lava lamps bubbling in warm oil, porcelain poodle figurines, and delightfully unabashed mid-century camp.
          </p>
        </header>

        {/* Kitsch Collector Rarities */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "The Pink Lawn Flamingo",
              origin: "Don Featherstone 1957",
              desc: "Molded polyethylene lawn sculpture in vivid hot pink with yellow beak and steel wire legs.",
            },
            {
              title: "Astro Lava Lamp",
              origin: "Edward Craven Walker 1963",
              desc: "Hypnotic floating globules of colored paraffin wax suspended in chlorinated paraffin and water.",
            },
            {
              title: "Velvet Matador Portrait",
              origin: "Tijuana Souvenir 1971",
              desc: "Gleaming oil paint on pitch-black cotton velvet fabric creating luminous, high-contrast theatrical reflections.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#320B52] border-3 border-[#FFBE0B] space-y-2 shadow-[6px_6px_0px_#FF006E]"
            >
              <span className="text-[10px] font-sans text-[#00F5D4] font-black uppercase block">
                {item.origin}
              </span>
              <h3 className="text-xl font-black italic uppercase text-white">{item.title}</h3>
              <p className="text-xs text-pink-200 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#FF006E] pt-4 flex flex-wrap justify-between text-xs font-sans text-[#FFBE0B] uppercase tracking-widest font-black">
          <span>SO TASTELESS IT BECOMES SUBLIME</span>
          <span>GENUINE RETRO AMERICANA NOVELTY</span>
        </footer>
      </div>
    </div>
  );
};
