"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Book, MapPin, Sparkles } from "lucide-react";

export const LeatherJournalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#18110D] text-[#EFE4D6] font-serif selection:bg-[#C59B27] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#C59B27] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // TRAVELERS-NOTEBOOK
        </a>
      )}

      {/* Vegetable-tanned raw leather patina */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#543822] bg-[#24170E] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#C59B27] uppercase tracking-[0.3em] font-bold border-b border-[#3D2614] pb-3">
            <span>TRAVELER'S NOTEBOOK // CHIANG MAI VEGETABLE-TANNED COWHIDE</span>
            <span className="text-neutral-400">PASSPORT SIZE &amp; BRASS ACCESSORIES</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Raw Leather &amp;<br /><span className="text-[#C59B27] not-italic font-normal">Brass Clips</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Thick, unpolished leather that develops a personal scratched patina with every journey, held together by simple elastic cords and carrying MD Paper fountain pen refills across five continents.
          </p>
        </header>

        {/* Travel Diary Modules */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              module: "REFURBISHABLE MD PAPER INSERTS",
              feature: "Bleed-Resistant Cotton Paper",
              desc: "Engineered in Japan specifically for fountain pen nibs, offering a delicate tactile feedback that makes writing a joy.",
            },
            {
              module: "SOLID BRASS INDEX CLIPS",
              feature: "Ages into Antique Luster",
              desc: "Heavy stamped brass clips designed to clamp open journal spreads in windy mountaintop train carriages.",
            },
            {
              module: "KRAFT PAPER ZIPPER POCKET",
              feature: "Currencies, Stamps & Ephemera",
              desc: "Cardstock accordion sleeves storing boarding passes, hotel keycards, and forgotten coins from past journeys.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#1F130B] border border-[#543822] space-y-2 hover:border-[#C59B27] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#C59B27] uppercase tracking-wider block font-bold">
                {item.feature}
              </span>
              <h3 className="text-lg font-normal italic text-white">{item.module}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3D2614] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>FOR ALL THE TRAVELERS WHO HAVE A FREE SPIRIT // TOKYO DESIGN</span>
          <span>THE MORE YOU USE IT, THE MORE IT BECOMES YOURS</span>
        </footer>
      </div>
    </div>
  );
};
