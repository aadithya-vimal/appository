"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Sliders } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CoolWhiteNordicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F8FC] text-[#1E293B] font-sans selection:bg-[#BAE6FD] selection:text-[#0C4A6E] overflow-x-clip text-left">
      <ThemeNavbar slug="cool-white" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-14">

      {/* Crisp glacial daylight clarity */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#CBD5E1] rounded-[36px] bg-white/90 p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#0284C7] uppercase tracking-[0.3em] font-bold">
            <span>SCANDINAVIAN ARCHITECTURAL LIGHT // 6500K ARCTIC DAYLIGHT</span>
            <span className="text-slate-400">OSLO FJORD ATELIER</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-[#0F172A] leading-none">
            Glacial White &amp;<br /><span className="text-[#0284C7] font-extralight italic">Polar Light</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed font-light">
            Pure northern ambient skylight reflected from fresh sea ice, double-glazed low-iron structural glass walls, sandblasted aluminum mullions, and razor-crisp geometric shadows.
          </p>
        </header>

        {/* Arctic Materiality Specifications */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              spec: "LOW-IRON STRUCTURAL GLASS",
              temp: "99% Color Rendering Index",
              desc: "Eliminates the green tint of standard float glass, transmitting the true crisp blue-white spectrum of winter morning skies.",
            },
            {
              spec: "ANODIZED MATTE ALUMINUM",
              temp: "Natural Silver Oxide Finish",
              desc: "Non-directional bead-blasted satin surface reflecting soft, cool diffused highlights without specular hotspot glare.",
            },
            {
              spec: "NORDIC GRANITE FLAGS",
              temp: "Light Grey Fjord Quarry",
              desc: "Flame-textured pale granite slabs providing thermal mass that stores daytime sunlight and releases it during freezing sub-zero nights.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#CBD5E1] space-y-2 shadow-sm hover:border-[#0284C7] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.temp}
              </span>
              <h3 className="text-base font-semibold text-[#0F172A]">{item.spec}</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="cool-white" footerNote={"DANISH DESIGN COUNCIL CERTIFIED LIGHT DISPERSION COLOR TEMPERATURE: 6500K D65 STANDARD ILLUMINANT"} />
    </div>
  );
};
