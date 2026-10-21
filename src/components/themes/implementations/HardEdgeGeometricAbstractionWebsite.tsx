"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Shapes, Square } from "lucide-react";

export const HardEdgeGeometricAbstractionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#111111] font-sans selection:bg-[#1D4ED8] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#111111] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#1D4ED8] transition-all shadow-md"
        >
          ← APPOSITORY // ELLSWORTH-HARD-EDGE
        </a>
      )}

      {/* Hard-edge flat unmodulated color planes */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-black p-8 sm:p-14 space-y-6 bg-white shadow-[12px_12px_0px_#1D4ED8]">
          <div className="flex justify-between items-center text-xs font-mono uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>ELLSWORTH KELLY &amp; CARMEN HERRERA // HARD-EDGE ABSTRACTION · 1962</span>
            <span className="text-[#1D4ED8]">ZERO ILLUSION // PURE UNMODULATED COLOR</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-black leading-none">
            Hard Edge &amp;<br /><span className="text-[#1D4ED8]">Color Planes</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-800 max-w-xl leading-relaxed font-medium">
            Razor-sharp boundaries masking out crisp architectural planes of pure, saturated, unmodulated acrylic color. No brushstrokes, no perspective depth—only the pure physical tension between adjacent shapes.
          </p>
        </header>

        {/* 4 Hard-Edge Monochromatic Planes */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { color: "bg-[#1D4ED8]", name: "COBALT BLUE", hex: "#1D4ED8" },
            { color: "bg-[#EA580C]", name: "CADMIUM ORANGE", hex: "#EA580C" },
            { color: "bg-[#059669]", name: "VIRIDIAN GREEN", hex: "#059669" },
            { color: "bg-[#111111]", name: "ONYX BLACK", hex: "#111111" },
          ].map((plane, i) => (
            <div key={i} className="border-4 border-black space-y-2 p-4 bg-white shadow-[4px_4px_0px_#000]">
              <div className={`h-24 ${plane.color} border-2 border-black`} />
              <div className="text-xs font-black uppercase text-black">{plane.name}</div>
              <div className="text-[10px] font-mono text-neutral-500">{plane.hex}</div>
            </div>
          ))}
        </div>

        {/* Hard-Edge Aesthetic Tenets */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              tenet: "THE FLAT UNMODULATED SURFACE",
              desc: "Paint applied with roller consistency, eliminating all evidence of human brush gesture to present color as an absolute object.",
            },
            {
              tenet: "THE RAZOR-SHARP TAPE LINE",
              desc: "Masking boundaries with surgical precision so color encounters color with zero bleeding, blending, or gradient transitions.",
            },
            {
              tenet: "SHAPED CANVAS ARCHITECTURE",
              desc: "Canvases constructed as custom geometric trapezoids and joined polyhedrons that break free from traditional rectangular frames.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-white border-2 border-black space-y-2">
              <h3 className="text-xs font-black uppercase text-black">{card.tenet}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-black pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-black">
          <span>WHITNEY MUSEUM OF AMERICAN ART PERMANENT COLLECTION</span>
          <span>WHAT YOU SEE IS WHAT YOU SEE // FRANK STELLA</span>
        </footer>
      </div>
    </div>
  );
};
