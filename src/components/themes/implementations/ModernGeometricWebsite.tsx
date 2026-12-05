"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Hexagon, Grid, Triangle, Square } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernGeometricWebsiteProps {
  isStandalone?: boolean;
}

export const ModernGeometricWebsite: React.FC<ModernGeometricWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F8F7F5] text-[#1A1A1A] font-sans selection:bg-[#E63E3E] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="modern-geometric" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Geometric pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'repeating-linear-gradient(60deg,#000 0px,#000 1px,transparent 1px,transparent 30px),repeating-linear-gradient(-60deg,#000 0px,#000 1px,transparent 1px,transparent 30px)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 border-2 border-[#1A1A1A] space-y-4">
          <div className="flex gap-2 mb-2">
            {["#E63E3E", "#1A1A1A", "#F5C842"].map(c => (
              <div key={c} className="w-4 h-4" style={{ background: c }} />
            ))}
          </div>
          <span className="text-xs font-mono font-bold uppercase tracking-[0.4em] text-[#888]">
            CONSTRUCTIVE MODERN GEOMETRY · GRID-FIRST ARCHITECTURE
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight">
            Form & Grid
          </h1>
          <p className="text-xs sm:text-sm text-[#555] max-w-xl leading-relaxed">
            Rigid orthogonal grid systems, primary geometric shapes, strong typographic contrast, and deliberate compositional asymmetry.
          </p>
        </header>

        <div className={`grid gap-3 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { bg: "#E63E3E", text: "white", title: "Primary Red", desc: "High-energy chromatic anchor establishing perceptual visual weight." },
            { bg: "#F5C842", text: "#1A1A1A", title: "Secondary Yellow", desc: "Luminous tension against red across complementary spectral axis." },
            { bg: "#1A1A1A", text: "white", title: "Structural Black", desc: "Anchoring geometric line weight and typographic authority." }
          ].map((item, i) => (
            <div key={i} className="p-6 space-y-2" style={{ background: item.bg, color: item.text }}>
              <h3 className="font-black text-xl uppercase">{item.title}</h3>
              <p className="text-xs leading-relaxed opacity-80">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-geometric" />
    </div>
  );
};
