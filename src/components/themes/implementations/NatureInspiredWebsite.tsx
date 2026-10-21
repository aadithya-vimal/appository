"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Feather, Droplets, Leaf } from "lucide-react";

export const NatureInspiredWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F6F0] text-[#1E2D24] font-mono selection:bg-[#3A5A40] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#3A5A40] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#1E2D24] transition-all shadow-md"
        >
          ← APPOSITORY // BIOMIMICRY
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#588157] rounded-3xl bg-white p-8 sm:p-12 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs text-[#3A5A40] uppercase tracking-widest font-black border-b border-[#CCD5AE] pb-3">
            <span>BIOMIMICRY INSTITUTE // 3.8 BILLION YEARS OF R&amp;D</span>
            <span className="text-[#588157]">JANINE BENYUS CANON</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-bold uppercase tracking-tight text-[#1E2D24]">
            Nature's Blueprints
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-medium">
            Studying evolutionary adaptations to solve engineering bottlenecks: superhydrophobic nanostructures, low-drag aerodynamic riblets, and structural coloration.
          </p>
        </header>

        {/* Biomimetic Case Studies */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              specimen: "LOTUS LEAF (NELUMBO)",
              innovation: "Superhydrophobic Coating",
              desc: "Microscopic wax papillose bumps creating 160° contact angles causing water droplets to roll away, taking dirt with them.",
            },
            {
              specimen: "SHARK DENTICLES",
              innovation: "Aerodynamic Drag Reduction",
              desc: "Riblet grooves along shark scales preventing turbulent micro-vortices, reducing drag on aircraft fuselages by 8%.",
            },
            {
              specimen: "KINGFISHER BEAK",
              innovation: "Shinkansen Bullet Train",
              desc: "Streamlined wedge beak entering water without splashing adapted to eliminate supersonic tunnel sonic booms.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#A3B18A] space-y-2 shadow-sm hover:border-[#3A5A40] transition-colors"
            >
              <span className="text-[10px] text-[#588157] font-bold uppercase block">
                {item.specimen}
              </span>
              <h3 className="text-base font-bold text-[#1E2D24] uppercase">{item.innovation}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#CCD5AE] pt-4 flex flex-wrap justify-between text-xs text-[#588157] uppercase tracking-widest font-bold">
          <span>LIFE CREATES CONDITIONS CONDUCIVE TO LIFE</span>
          <span>NATURE AS MODEL, MEASURE &amp; MENTOR</span>
        </footer>
      </div>
    </div>
  );
};
