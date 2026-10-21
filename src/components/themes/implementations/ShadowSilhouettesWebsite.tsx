"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Sparkles, Moon, Compass } from "lucide-react";

export const ShadowSilhouettesWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08090C] text-[#E0DACE] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // TANIZAKI-SHADOWS
        </a>
      )}

      {/* Tokonoma alcove deep shadow graduation */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#57482D] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-[0.3em] font-bold">
            <span>IN PRAISE OF SHADOWS // JUN'ICHIRŌ TANIZAKI · 1933</span>
            <span className="text-neutral-500">THE TOKONOMA ALCOVE</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Penumbra &amp;<br /><span className="text-[#D4AF37] not-italic font-normal">Gold Lacquer</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
            We find beauty not in the thing itself but in the patterns of shadows, the light and the darkness, that one thing against another creates. Lacquerware glowing softly in the depths of dim rooms.
          </p>
        </header>

        {/* Aesthetic Principles of Japanese Shadow */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              principle: "URUSHI GOLD LACQUER",
              medium: "Black Sap & Gold Dust",
              desc: "Gilded patterns on a black lacquer soup bowl are not meant to be seen in bright electric light, but to catch the faint flickering reflection of a candle.",
            },
            {
              principle: "THE SHOJI SCREEN",
              medium: "Mulberry Bark & Cedar Slats",
              desc: "Translucent washi paper does not allow direct glare, but rather drinks in the sunlight and breathes it back out as a cool, tranquil luminescence.",
            },
            {
              principle: "THE DEEP EAVES",
              medium: "Low Heavy Tile Overhangs",
              desc: "Traditional Japanese roofs create massive overhangs of quiet darkness, pushing the rooms back into a protective cocoon of serene twilight.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#0E1017] border border-[#3A3222] space-y-2 hover:border-[#D4AF37] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.medium}
              </span>
              <h3 className="text-xl font-normal italic text-white">{item.principle}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#3A3222] pt-6 flex flex-wrap justify-between text-xs font-sans text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE ESSENCE OF JAPANESE AESTHETICS LIES IN THE MASTERY OF SHADOW</span>
          <span>CANDLELIGHT LUMINANCE: 1.0 LUX</span>
        </footer>
      </div>
    </div>
  );
};
