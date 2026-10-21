"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Crown, Heart, Flower2 } from "lucide-react";

export const EclecticMaximalismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#1A0933] text-[#FFE8D6] font-serif selection:bg-[#E8B800] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E8B800] text-black text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(232,184,0,0.6)]"
        >
          ← APPOSITORY // MAXIMAL-MORE
        </a>
      )}

      {/* Jewel-toned maximalist explosion */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#E8B800] rounded-3xl bg-gradient-to-br from-[#2E0854] via-[#5E2B97] to-[#800020] p-8 sm:p-14 space-y-6 shadow-[12px_12px_0px_#097969] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-sans text-[#E8B800] uppercase tracking-[0.3em] font-black border-b-2 border-[#E8B800]/30 pb-4">
            <span>MORE IS MORE &amp; LESS IS A BORE // THE MAXIMALIST MANIFESTO</span>
            <span>AMETHYST &amp; GILT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black italic tracking-tight text-white drop-shadow-[5px_5px_0px_#097969] leading-none">
            Opulent Riot
          </h1>

          <p className="text-xs sm:text-sm text-pink-100 max-w-xl leading-relaxed font-sans font-medium">
            Clashing Bengal tiger velvet, Venetian rococo mirrors, chinoiserie peacock murals, crystal candelabras, and fearless jewel-toned saturation.
          </p>
        </header>

        {/* Dense Maximalist Layers */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Chinoiserie Silk Wallcovering",
              palette: "Gold Leaf · Peacock Teal",
              desc: "Hand-painted 18th-century silk wallpaper depicting blooming tree peonies, exotic pheasants, and cascading blossoms.",
            },
            {
              title: "Bengal Velvet Upholstery",
              palette: "Burnt Ochre · Jet Black",
              desc: "Deep-pile cut velvet printed in dramatic tiger stripes over a hand-carved baroque salon daybed.",
            },
            {
              title: "Murano Glass Chandelier",
              palette: "Ruby Red · Emerald Droplets",
              desc: "Twenty-four curved blown-glass branches dripping with hand-faceted crystal prisms reflecting candlelight.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#280D45] border-3 border-[#E8B800] space-y-2 shadow-[8px_8px_0px_#E8B800] hover:scale-105 transition-transform"
            >
              <span className="text-[10px] font-sans text-[#00F0FF] font-black uppercase block">
                {item.palette}
              </span>
              <h3 className="text-xl font-black italic text-white">{item.title}</h3>
              <p className="text-xs text-purple-200 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-[#E8B800]/40 pt-6 flex flex-wrap justify-between text-xs font-sans text-[#E8B800] uppercase tracking-widest font-black">
          <span>IRIS APFEL PHILOSOPHY: MORE IS MORE</span>
          <span>FEARLESS PATTERN CLASHING</span>
        </footer>
      </div>
    </div>
  );
};
