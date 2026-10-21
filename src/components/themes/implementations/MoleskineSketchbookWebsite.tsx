"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Book, Edit3, Compass, Sparkles } from "lucide-react";

export const MoleskineSketchbookWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E6] text-[#262421] font-serif selection:bg-[#E8DCC2] selection:text-[#262421] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#1C1C1E] text-[#FAF5E6] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#C49746] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // MOLESKINE-NOTEBOOK
        </a>
      )}

      {/* Heavy ivory sketchbook paper texture */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-2 border-[#DCD0B4] rounded-[28px] bg-white/90 p-8 sm:p-14 space-y-6 shadow-sm relative">
          <div className="flex justify-between items-center text-xs font-sans text-[#8C7446] uppercase tracking-[0.3em] font-bold border-b border-[#EAE0CA] pb-3">
            <span>MOLESKINE ART COLLECTION // 165 GSM ACID-FREE SKETCH PAPER</span>
            <span className="text-[#1C1C1E]">ELASTIC BAND &amp; EXPANDABLE POCKET</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#262421] leading-none">
            Round Corners &amp;<br /><span className="text-[#8C7446] not-italic font-normal">Thread-Bound Spine</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            Carried by Hemingway, Picasso, and Chatwin through Parisian cafes and Andalusian hills. Oilcloth-bound covers protecting intimate cross-hatched architectural observations.
          </p>
        </header>

        {/* Sketchbook Features */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              feature: "THREAD-BOUND FLUID LAY-FLAT",
              spec: "180° Flat Spine Opening",
              desc: "Opens completely flat across a double-page spread, letting panoramic horizon drawings cross seamlessly over the center gutter.",
            },
            {
              feature: "HEAVYWEIGHT 165 GSM IVORY",
              spec: "Resistant to Ink Bleed-Through",
              desc: "Absorbs fountain pen Higgins India ink and light watercolor washes without paper cockling or ghosting on reverse pages.",
            },
            {
              feature: "EXPANDABLE BELLOWS POCKET",
              spec: "Cardboard & Cloth Back Pocket",
              desc: "Tucked inside the back cover to collect loose sketches, museum ticket stubs, train passes, and pressed botanical leaves.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#DCD0B4] space-y-2 shadow-sm hover:border-[#8C7446] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#8C7446] uppercase tracking-wider block font-bold">
                {item.spec}
              </span>
              <h3 className="text-lg font-normal italic text-[#262421]">{item.feature}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#DCD0B4] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>IN CASE OF LOSS, PLEASE RETURN TO: TRAVELER AT HEART</span>
          <span>REWARD: PROMISE OF AN UNFINISHED TALE</span>
        </footer>
      </div>
    </div>
  );
};
