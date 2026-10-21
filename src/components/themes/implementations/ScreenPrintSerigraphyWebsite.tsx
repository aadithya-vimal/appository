"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sliders, Sparkles, Layers, Target } from "lucide-react";

export const ScreenPrintSerigraphyWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F4EE] text-[#141416] font-mono selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF007F] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // SERIGRAPHY-PULL
        </a>
      )}

      {/* Misregistration overlapping pop colors */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#00F0FF] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span className="text-[#FF007F]">THE FACTORY SILKSCREEN WORKSHOP // 230 MONOFILAMENT MESH</span>
            <span className="text-black flex items-center gap-1">
              <Target className="w-4 h-4 text-cyan-500" />
              REGISTRATION: +0.5MM OFFSET
            </span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-black leading-none">
            Squeegee Pull &amp;<br /><span className="text-[#00F0FF] drop-shadow-[4px_4px_0px_#FF007F]">Overprint</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-bold">
            Hard durometer polyurethane squeegee blades dragging thick viscous speedball inks through photographic emulsion mesh, deliberate registration slips creating vivid CMYK halo edges.
          </p>
        </header>

        {/* 4 Process Screen Layers */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { color: "border-[#00F0FF] bg-cyan-50 text-[#00A8B5]", ink: "CYAN PULL", desc: "First pass; crisp cool definition across shadow values." },
            { color: "border-[#FF007F] bg-pink-50 text-[#FF007F]", ink: "MAGENTA PASS", desc: "Second pass; vibrant electric warmth flooding the midtones." },
            { color: "border-[#EAB308] bg-yellow-50 text-[#CA8A04]", ink: "YELLOW WASH", desc: "Third pass; high-voltage brilliance illuminating highlights." },
            { color: "border-black bg-neutral-100 text-black", ink: "KEY BLACK", desc: "Final pass; halftone dots locking in the structural portrait." },
          ].map((screen, i) => (
            <div key={i} className={`p-5 rounded-none border-4 space-y-1 ${screen.color}`}>
              <div className="text-sm font-black uppercase tracking-wider">{screen.ink}</div>
              <p className="text-[11px] font-sans leading-relaxed text-neutral-700">{screen.desc}</p>
            </div>
          ))}
        </div>

        {/* Serigraphy Workshop Axioms */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "THE BEAUTY OF OFF-REGISTER",
              desc: "When colors slip just a fraction of a millimeter off alignment, unexpected third and fourth colors bloom along boundary borders.",
            },
            {
              title: "DIAZO PHOTO EMULSION",
              desc: "UV light exposure units burning high-contrast transparency films directly onto light-sensitive water-resistant stencils.",
            },
            {
              title: "WATER-BASED FLAT INK DENSITY",
              desc: "100% flat matte opaque pigment coverage that sits proudly on the surface of heavy French archival paper sheets.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-white border-2 border-black space-y-2 shadow-[4px_4px_0px_#000]">
              <h3 className="text-xs font-black uppercase text-black">{card.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-black pt-6 flex flex-wrap justify-between text-xs text-neutral-600 uppercase tracking-widest font-black">
          <span>ANDY WARHOL STUDIO ARCHIVE // THE POP ART SCREEN REVOLUTION</span>
          <span>SQUEEGEE ANGLE: 45 DEGREES // FLOOD AND PULL</span>
        </footer>
      </div>
    </div>
  );
};
