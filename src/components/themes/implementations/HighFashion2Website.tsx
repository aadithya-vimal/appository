"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Crown, Sparkles, Layers, Box } from "lucide-react";

export const HighFashion2Website: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08080A] text-[#F4F4F5] font-sans selection:bg-[#A3E635] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#A3E635] text-black text-[10px] font-mono uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(163,230,53,0.5)]"
        >
          ← APPOSITORY // KAWAKUBO-COUTURE
        </a>
      )}

      {/* Avant-garde architectural silhouette */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-neutral-800 rounded-none bg-[#121216] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#A3E635] uppercase tracking-[0.3em] font-bold border-b border-neutral-800 pb-3">
            <span>COMME DES GARÇONS ARCHIVAL RETROSPECTIVE // BODY MEETS DRESS</span>
            <span>PARIS · AUTUMN/WINTER 1997</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-white leading-none">
            Architectural<br /><span className="text-[#A3E635]">Sculpture</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-mono">
            Rei Kawakubo's "Lumps and Bumps": padded down pillows sewn into asymmetrical stretch gingham dresses, completely obliterating traditional notions of human anatomical beauty.
          </p>
        </header>

        {/* Avant-Garde Couture Masterworks */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              house: "IRIS VAN HERPEN",
              work: "Biopiracy 3D Polyurethane",
              desc: "Selective Laser Sintering (SLS) additive manufacturing creating flexible biomimetic exoskeleton gowns that ripple like ocean waves.",
            },
            {
              house: "RICK OWENS",
              work: "Brutalist Architectural Gabardine",
              desc: "Monumental distorted wool and leather tailoring with extreme padded shoulders, dropped crotches, and towering tractor sole boots.",
            },
            {
              house: "ALEXANDER MCQUEEN",
              work: "Voss Razor Clam Bodice · 2001",
              desc: "A dress entirely constructed from hundreds of hand-gathered North Sea razor clam shells, worn inside a glass padded asylum cube.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#121216] border border-neutral-800 space-y-2 hover:border-[#A3E635] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#A3E635] font-black uppercase block">
                {item.house}
              </span>
              <h3 className="text-base font-bold uppercase text-white">{item.work}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE DRESS IS NOT AN ORNAMENT // THE DRESS IS A SCULPTURAL BODY</span>
          <span>FASHION AS RADICAL CONTEMPORARY ART</span>
        </footer>
      </div>
    </div>
  );
};
