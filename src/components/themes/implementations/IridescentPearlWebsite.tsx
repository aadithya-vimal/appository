"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Layers, Compass, Eye } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const IridescentPearlWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#F5F3FF] via-[#ECFEFF] to-[#FFF1F2] text-[#1E1B4B] font-sans selection:bg-[#F472B6] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="iridescent" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Pearlescent thin-film interference background */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-white/60 rounded-[36px] bg-white/70 backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-[0_20px_60px_rgba(168,85,247,0.12)] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#A855F7] uppercase tracking-[0.3em] font-bold border-b border-purple-100 pb-3">
            <span>MOTHER-OF-PEARL NACRE // THIN-FILM BRAGG WAVE INTERFERENCE</span>
            <span className="text-[#0D9488]">STRUCTURAL COLOR // ZERO PIGMENT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-[#F472B6] to-[#A855F7] leading-none">
            Nacre Aragonite &amp;<br /><span className="text-[#1E1B4B] italic">Angle Shifting</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-light">
            Microscopic microscopic sheets of hexagonal aragonite crystals separated by elastic biopolymer conchiolin, constructive interference splitting white daylight into shimmering peacock greens, soft rose pinks, and violet halos.
          </p>
        </header>

        {/* Structural Iridescence in Nature */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              phenomenon: "SOUTH SEA PEARL OYSTER",
              nacre: "Hexagonal Aragonite Tablets",
              desc: "Thousands of 500nm crystalline layers creating deep orient and iridescent overtone lusters that roll as the gem moves.",
            },
            {
              phenomenon: "JEWEL BEETLE ELYTRA",
              nacre: "Chitin Helical Nanostructures",
              desc: "Reflecting circularly polarized light to produce blinding metallic emerald and sapphire armor shields.",
            },
            {
              phenomenon: "MORPHO BUTTERFLY WINGS",
              nacre: "Christmas Tree Nanotrees",
              desc: "Microscopic ridge scales destructively canceling red wavelengths while reflecting pure cobalt blue without fading for centuries.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white/80 border border-white space-y-2 shadow-sm hover:border-[#F472B6] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#0D9488] uppercase tracking-wider block font-bold">
                {item.nacre}
              </span>
              <h3 className="text-base font-medium text-[#1E1B4B]">{item.phenomenon}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="iridescent" footerNote={"BRAGG EQUATION (2D SIN θ = Nλ) // WAVELENGTH INTERFERENCE THE COLOR CHANGES WITH EVERY GLANCE"} />
    </div>
  );
};
