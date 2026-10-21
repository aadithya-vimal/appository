"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Droplets, Wind, Sparkles, Moon } from "lucide-react";

export const SpaWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#12161A] text-[#EDEFEF] font-serif selection:bg-[#5BC0BE] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#5BC0BE] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // THERMAL-SPA
        </a>
      )}

      {/* Steaming hot spring mist radiance */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-slate-700/60 rounded-[36px] bg-[#1A2026]/90 p-8 sm:p-14 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-xs font-sans text-[#5BC0BE] uppercase tracking-[0.3em] font-bold border-b border-slate-700/40 pb-3">
            <span>VALS THERMAL QUARTZITE BATHS // MINERAL SPRING</span>
            <span>WATER TEMPERATURE: 38.5°C</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-extralight italic tracking-tight text-white leading-none">
            Thermal Waters &amp;<br /><span className="text-[#5BC0BE]">Quartzite Stone</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Peter Zumthor inspired monolithic grey gneiss slabs, natural sulfur and silica hot springs, eucalyptus herbal steam grottos, and tranquil meditative repose.
          </p>
        </header>

        {/* Bathhouse Chambers */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              chamber: "THE FIRE BATH // 42°C",
              title: "Calderium Thermal Pool",
              desc: "Deep red quartzite stones submerged under intensely hot mineral water to open microvascular circulation.",
            },
            {
              chamber: "THE ICE GROTTO // 14°C",
              title: "Frigidarium Plunge",
              desc: "Steep slate basin fed by alpine glacial runoff providing an instantaneous invigorating temperature contrast.",
            },
            {
              chamber: "THE FLOWER BATH // 34°C",
              title: "Marigold & Lavender Steam",
              desc: "Floating golden marigold petals and steam infused with organic French mountain lavender oils.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#1E252D] border border-slate-700/50 space-y-2 shadow-lg hover:border-[#5BC0BE] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#5BC0BE] uppercase tracking-wider block font-bold">
                {item.chamber}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.title}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700/60 pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-400 uppercase tracking-widest font-bold">
          <span>HIGH MINERAL CONTENT: SILICA, SULFUR, MAGNESIUM</span>
          <span>SILENCE REQUESTED THROUGHOUT THE BATHS</span>
        </footer>
      </div>
    </div>
  );
};
