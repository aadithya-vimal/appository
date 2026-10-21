"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Crown, Compass, Shield } from "lucide-react";

export const HighFantasyKingdomWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#100720] text-[#EDE7F6] font-serif selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#F59E0B] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(245,158,11,0.6)]"
        >
          ← APPOSITORY // CELESTIAL-CITADEL
        </a>
      )}

      {/* Arcane leyline shimmer */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#F59E0B] rounded-[36px] bg-[#1C0F38]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md relative">
          <div className="flex justify-between items-center text-xs font-sans text-[#F59E0B] uppercase tracking-[0.3em] font-bold border-b border-purple-900/50 pb-3">
            <span>FLOATING CITADEL OF AETHORIA // KIRIN TOR GRAND ARCHIVE</span>
            <span className="text-[#38BDF8]">LEY LINE HARMONICS: 100% RESONANT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Celestial Spires &amp;<br /><span className="text-[#F59E0B] not-italic font-normal">Arcane Wells</span>
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-sans font-light">
            Levitating crystalline towers anchored above mountain clouds, flowing rivers of liquefied starlight, grand spell-weaving sanctuaries, and high elven magical dynasties.
          </p>
        </header>

        {/* High Magic Wonders */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              wonder: "THE SUNWELL CONDUIT",
              order: "Pure Arcane Radiance",
              desc: "A bottomless font of luminous mystical energy sustaining thousands of levitating palace bridges and ward barriers.",
            },
            {
              wonder: "CELESTIAL OBSERVATORY",
              order: "Divination & Astral Charts",
              desc: "Giant floating gyroscope rings calculating the convergence of twin moons to predict the birth of planar portals.",
            },
            {
              wonder: "THE LIVING LIBRARY",
              order: "Sentient Grimoire Archives",
              desc: "Millions of floating illuminated tomes whispering forgotten draconic spells to initiates walking crystalline corridors.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#1C0F38] border border-[#F59E0B]/40 space-y-2 shadow-lg hover:border-[#F59E0B] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.order}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.wonder}</h3>
              <p className="text-xs text-purple-200/70 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-900/50 pt-6 flex flex-wrap justify-between text-xs font-sans text-purple-300/60 uppercase tracking-widest font-bold">
          <span>HIGH ELVEN ROYAL MAGISTRY CANON</span>
          <span>SHIELDED BY THE SEVENFOLD STAR WARD</span>
        </footer>
      </div>
    </div>
  );
};
