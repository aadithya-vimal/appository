"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, MapPin, Moon } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HospitalityLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen w-full bg-[#EFECE6] text-[#25221E] font-serif selection:bg-[#7D6B58] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="hospitality-luxury" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-b border-[#D5CEC2] pb-10 space-y-4 text-center">
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#7D6B58] block">
            THE DOLOMITES RETREAT &amp; SPA · 1,940 METERS
          </span>
          <h1 className="text-5xl sm:text-8xl font-light italic tracking-tight text-[#1E1B17]">
            Sanctuary in Stone
          </h1>
          <p className="text-xs font-sans text-[#6B6154] uppercase tracking-[0.25em] max-w-lg mx-auto leading-relaxed">
            Private Alpine Chalets · Thermal Spring Baths · Forest Gastronomy
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "The Meadow Suite",
              sqm: "185 m² · Heated Slate Terrace",
              desc: "Framed panorama of the Rosengarten massif. Open hearth fireplace stocked with cured larch wood.",
            },
            {
              title: "Mineral Water Pavilion",
              sqm: "Private Spring Access",
              desc: "Deep thermal subterranean pools rich in magnesium and silica, heated by geothermal rock conduits.",
            },
            {
              title: "Cellar Dining",
              sqm: "Three Michelin Keys",
              desc: "Foraged pine tips, wild porcini carpaccio, and biodynamic Alto Adige terroirs curated by Master Sommelier.",
            },
          ].map((item, i) => (
            <div key={i} className="space-y-3 bg-[#FAF8F5]/80 p-6 rounded-2xl border border-[#D5CEC2]">
              <h3 className="text-2xl font-light italic text-[#1E1B17]">{item.title}</h3>
              <div className="text-[10px] font-sans text-[#7D6B58] uppercase tracking-wider font-medium">
                {item.sqm}
              </div>
              <p className="text-xs font-sans text-[#524B40] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="border-t border-[#D5CEC2] pt-8 flex flex-wrap justify-between items-center text-xs font-sans text-[#7D6B58] uppercase tracking-widest">
          <span>Private Helipad Coordinate: 46.5386° N, 11.7242° E</span>
          <span>Inquiries: concierge@sanctuary-resort.com</span>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="hospitality-luxury" />
    </div>
  );
};
