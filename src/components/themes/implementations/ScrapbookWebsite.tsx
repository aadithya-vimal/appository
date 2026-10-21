"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Heart, Camera, Bookmark, Sparkles } from "lucide-react";

export const ScrapbookWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EADCC9] text-[#3D281D] font-serif selection:bg-[#B27357] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#B27357] text-white text-[10px] font-sans uppercase tracking-[0.2em] font-bold hover:bg-[#3D281D] transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // SCRAPBOOK
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Scrapbook Album Cover / Page Header */}
        <header className="border-4 border-[#C4AF98] rounded-3xl bg-[#FAF6EE] p-8 sm:p-12 space-y-4 shadow-xl relative overflow-hidden">
          {/* Washi tape strips on corners */}
          <div className="absolute -top-2 left-8 w-24 h-6 bg-[#C5D3BA]/80 border border-[#A7B99A] rotate-[-5deg] pointer-events-none" />
          <div className="absolute -top-2 right-12 w-28 h-6 bg-[#E8C5C8]/80 border border-[#D5A8AC] rotate-[4deg] pointer-events-none" />

          <div className="flex justify-between items-center text-xs font-sans text-[#8A634E] uppercase tracking-[0.25em] font-bold border-b border-[#E3D4C1] pb-3">
            <span>MEMORIES &amp; KEEPSAKES // VOLUME 04</span>
            <span>SUMMER ROAD TRIP · JULY 2024</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-normal tracking-tight text-[#3D281D]">
            Our Memory Album
          </h1>

          <p className="text-xs sm:text-sm text-[#664C3B] max-w-xl leading-relaxed font-sans">
            Washi tape swatches, Polaroid photo prints with ballpoint scribbles, pressed wildflower lavender stems, coffee-stained ticket stubs, and handwritten journal notes.
          </p>
        </header>

        {/* Polaroid Snapshots Grid */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Pacific Coast Highway",
              date: "July 14 · Sunset Vista",
              tapeColor: "bg-[#EBD2B4]",
              angle: "rotate-[-3deg]",
            },
            {
              title: "Little Cabin in Big Sur",
              date: "July 18 · Morning Mist",
              tapeColor: "bg-[#C5D3BA]",
              angle: "rotate-[2deg]",
            },
            {
              title: "Wildflower Meadows",
              date: "July 22 · Lavender fields",
              tapeColor: "bg-[#E8C5C8]",
              angle: "rotate-[-1.5deg]",
            },
          ].map((polaroid, i) => (
            <div
              key={i}
              className={`p-4 pb-8 bg-white border border-[#D6C4B0] shadow-lg space-y-3 relative transition-transform hover:scale-105 ${polaroid.angle}`}
            >
              {/* Washi tape on photo */}
              <div className={`absolute -top-3 left-1/3 w-20 h-5 ${polaroid.tapeColor} border border-black/10 rotate-[-2deg] shadow-sm`} />

              {/* Photo placeholder area */}
              <div className="h-44 bg-[#EFE9DF] rounded-sm flex items-center justify-center text-[#A69584]">
                <Camera className="w-8 h-8 opacity-40" />
              </div>

              {/* Polaroid bottom caption area */}
              <div className="pt-2">
                <h3 className="text-base font-medium text-[#3D281D]">{polaroid.title}</h3>
                <span className="text-xs text-[#8A634E] italic font-sans">{polaroid.date}</span>
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#C4AF98] pt-4 flex flex-wrap justify-between text-xs font-sans text-[#8A634E] uppercase tracking-widest">
          <span>BOUND WITH LINEN THREAD &amp; ACID-FREE GLUE</span>
          <span>KEEP FOREVER</span>
        </footer>
      </div>
    </div>
  );
};
