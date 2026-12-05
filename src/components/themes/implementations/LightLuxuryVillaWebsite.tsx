"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Anchor, Sun } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const LightLuxuryVillaWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FAF7F2] text-[#241F1A] font-serif selection:bg-[#D4AF37] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="light-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Sunlit Riviera terrace balustrade */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b-2 border-[#D4AF37] pb-10 space-y-6">
          <div className="flex justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-[0.3em] font-bold">
            <span>CÔTE D'AZUR PRIVATE ESTATE // SAINT-JEAN-CAP-FERRAT</span>
            <span className="text-[#0284C7]">RIVA AQUARAMA MOORED</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light italic tracking-tight text-[#241F1A] leading-none">
            Carrara Marble &amp;<br /><span className="text-[#D4AF37] not-italic font-normal">Mediterranean Sun</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-sans font-light">
            White marble colonnades opening directly onto turquoise Mediterranean cliffs, private saltwater infinity pools fed by deep sea swells, chilled vintage champagne, and absolute quiet elegance.
          </p>
        </header>

        {/* Estate Amenities */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              amenity: "PRIVATE SEA ACCESS DOCK",
              feature: "Mahogany Riva Speedboat",
              desc: "Carved stone staircase descending sheer maritime pines directly into the crystalline azure waters of the private cove.",
            },
            {
              amenity: "THE BELVEDERE LOGGIA",
              feature: "White Carrara Colonnades",
              desc: "Shaded vaulted dining terrace where sea breezes flutter sheer linen drapery during long midsummer lunches.",
            },
            {
              amenity: "HEATED CLIFFSIDE LAP POOL",
              feature: "Natural Saltwater Filtration",
              desc: "Infinity edge cantilevered forty meters above crashing surf with uninterrupted panoramic views toward Monaco.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border border-[#E3DAC8] space-y-2 shadow-sm hover:border-[#D4AF37] transition-colors"
            >
              <span className="text-[10px] font-sans text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.feature}
              </span>
              <h3 className="text-xl font-normal italic text-[#241F1A]">{item.amenity}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="light-luxury" footerNote={"SOTHEBY'S INTERNATIONAL REALTY HISTORIC ASSET ARCHIVE ESTATE GROUNDS: 4.2 HECTARES OF BOTANICAL PALMS"} />
    </div>
  );
};
