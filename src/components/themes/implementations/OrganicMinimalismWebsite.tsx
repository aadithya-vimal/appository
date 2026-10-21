"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const OrganicMinimalismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F6F4EE] text-[#292623] font-serif selection:bg-[#C2B7A3] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#292623] text-[#F6F4EE] text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-[#C2B7A3] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // JAPANDI-MIN
        </a>
      )}

      <div className="max-w-3xl mx-auto space-y-20">
        <header className="space-y-6 pt-10">
          <div className="flex justify-between items-center text-[10px] font-sans text-neutral-500 uppercase tracking-[0.5em]">
            <span>AXEL VERVOORDT WABI-SABI DISCOURSE // VOL. II</span>
            <span>BEAUTY IN IMPERFECTION</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-[#292623] leading-none">
            Limewash &amp;<br /><span className="font-normal text-neutral-500">Bleached Oak</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-md leading-relaxed font-sans font-light">
            Textured lime-plaster walls catching soft afternoon raking light, an unglazed stoneware vessel holding a single dried branch, and the eloquence of empty space.
          </p>
        </header>

        <div className={`grid gap-12 border-t border-[#E2DDD3] pt-12 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              index: "01",
              title: "Limewash Texture",
              desc: "Mineral slaked-lime paint brushed in gentle cross-hatch strokes, creating cloudy matte depth.",
            },
            {
              index: "02",
              title: "Bleached White Oak",
              desc: "Solid timber finished with natural white soap flakes, revealing open grain without artificial polyurethane sheen.",
            },
            {
              index: "03",
              title: "The Singular Vessel",
              desc: "Hand-pinched black raku ceramic bowl displaying crackle glaze fissures mended with gold lacquer.",
            },
          ].map((item) => (
            <div key={item.index} className="space-y-3">
              <span className="text-[10px] font-sans text-neutral-400 block">{item.index}</span>
              <h3 className="text-lg font-light text-[#292623] uppercase tracking-wider">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E2DDD3] pt-6 flex justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest">
          <span>REDUCTION TO THE ESSENTIAL ESSENCE</span>
          <span>MATERIAL TIME HONESTY</span>
        </footer>
      </div>
    </div>
  );
};
