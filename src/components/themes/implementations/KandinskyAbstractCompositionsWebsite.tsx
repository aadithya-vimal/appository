"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Shapes } from "lucide-react";

export const KandinskyAbstractCompositionsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5E8] text-[#181614] font-serif selection:bg-[#DC2626] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#181614] text-[#FAF5E8] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#DC2626] transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // KANDINSKY-VIII
        </a>
      )}

      {/* Bauhaus canvas texture with colliding abstract geometry */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#181614] bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#DC2626] relative rotate-[0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#DC2626] uppercase tracking-[0.3em] font-black border-b-2 border-[#181614] pb-3">
            <span>WASSILY KANDINSKY // BAUHAUS WEIMAR · COMPOSITION VIII 1923</span>
            <span className="text-[#1E40AF]">POINT AND LINE TO PLANE</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-[#181614] leading-none">
            Concentric Circles &amp;<br /><span className="text-[#DC2626] italic font-serif">Diagonal Vectors</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-medium">
            Non-objective geometrical orchestration where floating checkered grids, intersecting triangles, and multi-colored circular halos resonate together like a cosmic musical symphony.
          </p>
        </header>

        {/* Kandinsky Synthesia Color Theories */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              form: "THE CONCENTRIC CIRCLE",
              tone: "Spiritual Inner Resonance",
              desc: "A blue circle receding inward into quiet spiritual depths, contrasted with a sharp yellow triangle reaching outward with fanfare brass trumpet energy.",
            },
            {
              form: "THE DYNAMIC DIAGONAL",
              tone: "Tension & Velocity",
              desc: "Razor-thin black drafting vectors slicing across warm canvas space, creating asymmetric gravitational tension and kinetic momentum.",
            },
            {
              form: "THE FREE-FLOATING CRESCENT",
              tone: "Organic Counter-Rhythm",
              desc: "Soft serpentine curves and organic crescent moons softening the rigid mathematical precision of intersecting right-angle grids.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-[#181614] space-y-2 shadow-[4px_4px_0px_#181614] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              <span className="text-[10px] font-mono text-[#1E40AF] uppercase tracking-wider block font-bold">
                {item.tone}
              </span>
              <h3 className="text-base font-bold uppercase text-[#181614]">{item.form}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#181614] pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>GUGGENHEIM MUSEUM PERMANENT COLLECTION // NEW YORK</span>
          <span>COLOR IS THE KEYBOARD // THE EYES ARE THE HAMMERS</span>
        </footer>
      </div>
    </div>
  );
};
