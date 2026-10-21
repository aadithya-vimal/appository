"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const SwissStyleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#E30613] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#E30613] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-black transition-all shadow-md"
        >
          ← APPOSITORY // BASEL-SWISS
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-6 pt-6 border-b-4 border-black pb-12">
          <div className="flex justify-between items-center text-xs font-mono uppercase tracking-[0.3em] font-bold text-[#E30613]">
            <span>ALLGEMEINE GEWERBESCHULE BASEL // ARMIN HOFMANN</span>
            <span className="text-black">MANUAL OF GRAPHIC DESIGN · 1965</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black tracking-tight text-black uppercase leading-none">
            Point, Line<br />&amp; Contrast
          </h1>

          <p className="text-sm sm:text-base text-neutral-800 max-w-xl leading-relaxed font-medium">
            The fundamental visual contrast between dot and line, light and shade, curve and angle, static weight and dynamic motion, resolved into universal communicative clarity.
          </p>
        </header>

        {/* Hofmann Graphic Design Exercises */}
        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              exercise: "STUDY 01 // FORM CONTRAST",
              title: "The Circle and the Square",
              desc: "Juxtaposing an uncompromising hard rectilinear edge against the organic centrifugal curve of a solid black disc.",
            },
            {
              exercise: "STUDY 02 // PHOTO-CROP",
              title: "Ballet Dancer Hand Gesture",
              desc: "Extreme tight photographic crop of a ballerina's wrist paired with razor-sharp horizontal Helvetica typography.",
            },
            {
              exercise: "STUDY 03 // COLOR ACCENT",
              title: "The Solitary Red Counterpoint",
              desc: "A pure monochrome black-and-white field activated by a single geometric red dot carrying maximum semantic weight.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-2 border-t-2 border-black pt-4">
              <span className="text-[10px] font-mono text-[#E30613] uppercase tracking-wider block font-bold">
                {item.exercise}
              </span>
              <h3 className="text-lg font-black uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-black pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>EMIL RUDER TYPOGRAPHIE // BASEL SWITZERLAND</span>
          <span>OBJECTIVE FUNCTIONAL GRAPHIC COMMUNICATION</span>
        </footer>
      </div>
    </div>
  );
};
