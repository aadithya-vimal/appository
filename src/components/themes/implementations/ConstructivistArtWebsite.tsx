"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Hammer, Shield, Layers } from "lucide-react";

export const ConstructivistArtWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4EFEB] text-black font-sans selection:bg-[#D90429] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#D90429] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md rotate-[-2deg]"
        >
          ← APPOSITORY // RED-WEDGE-1919
        </a>
      )}

      {/* Diagonal red wedge composition */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#D90429] relative rotate-[-0.5deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#D90429] uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>EL LISSITZKY // BEAT THE WHITES WITH THE RED WEDGE · 1919</span>
            <span>PROUN: STATION FOR THE ART OF CREATION</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-black leading-none">
            The Red Wedge<br /><span className="text-[#D90429]">&amp; Tatlin Tower</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-800 max-w-xl leading-relaxed font-bold">
            Art into life! Death to decorative easel painting! Constructing the new collective reality through industrial typography, geometric dynamism, and revolutionary engineering.
          </p>
        </header>

        {/* Constructivist Monuments & Photomontages */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              artist: "VLADIMIR TATLIN · 1920",
              title: "Monument to the Third International",
              desc: "A 400-meter soaring spiral steel lattice cradling rotating geometric glass chambers for world telegraphy and legislation.",
            },
            {
              artist: "ALEXANDER RODCHENKO · 1924",
              title: "Books! (In All Branches of Knowledge)",
              desc: "Lily Brik cupping her mouth shouting through megaphone typography with red and black radiating sound cones.",
            },
            {
              artist: "VARVARA STEPANOVA · 1923",
              title: "Production Clothing (Prozodezhda)",
              desc: "Functional unisex worker overalls constructed with high-contrast geometric diagonal stripes for mechanical factory efficiency.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-3 border-black space-y-2 shadow-[6px_6px_0px_#000000] hover:scale-105 transition-transform"
            >
              <span className="text-[10px] font-mono text-[#D90429] font-black uppercase block">
                {item.artist}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-700 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-4 border-black pt-6 flex flex-wrap justify-between text-xs font-mono text-black uppercase tracking-widest font-black">
          <span>THE CONSTRUCTIVISTS: RODCHENKO, STEPANOVA, POPÓVA, LISSITZKY</span>
          <span>NOT MIRRORS TO REFLECT REALITY, BUT HAMMERS TO SHAPE IT</span>
        </footer>
      </div>
    </div>
  );
};
