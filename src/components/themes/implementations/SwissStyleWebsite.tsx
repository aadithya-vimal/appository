"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SwissStyleWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#000000] font-sans selection:bg-[#E30613] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="swiss-style" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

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
      </div>
      </div>
      <ThemeEcosystemSuite slug="swiss-style" footerNote={"EMIL RUDER TYPOGRAPHIE // BASEL SWITZERLAND OBJECTIVE FUNCTIONAL GRAPHIC COMMUNICATION"} />
    </div>
  );
};
