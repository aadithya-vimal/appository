"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Check, Layers, Square, Shield, Bell, ArrowRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const FlatDesignWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [flatTheme, setFlatTheme] = useState<"turquoise" | "emerald" | "peterRiver" | "alizarin">("turquoise");

  const flatPalettes = {
    turquoise: { primary: "#1ABC9C", dark: "#16A085", name: "Turquoise" },
    emerald: { primary: "#2ECC71", dark: "#27AE60", name: "Emerald" },
    peterRiver: { primary: "#3498DB", dark: "#2980B9", name: "Peter River" },
    alizarin: { primary: "#E74C3C", dark: "#C0392B", name: "Alizarin" },
  };

  const currentTheme = flatPalettes[flatTheme];

  return (
    <div className="relative min-h-screen w-full bg-[#ECF0F1] text-[#2C3E50] font-sans selection:bg-[#1ABC9C] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="flat-design" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Floating Standalone Return Button */}

      {/* Main Flat 2D Canvas Frame */}
      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        {/* Top Flat Header Bar */}
        <header
          style={{ backgroundColor: currentTheme.primary }}
          className="p-6 rounded-sm text-white flex flex-wrap items-center justify-between gap-4 transition-colors duration-200"
        >
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-white/80 block">
              FLAT DESIGN REVOLUTION · 2012–2014
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Radical 2D Functionalism
            </h1>
          </div>

          {/* Color Palette Switcher */}
          <div className="flex items-center gap-2">
            {(["turquoise", "emerald", "peterRiver", "alizarin"] as const).map((colorKey) => (
              <button
                key={colorKey}
                onClick={() => setFlatTheme(colorKey)}
                style={{ backgroundColor: flatPalettes[colorKey].primary }}
                className={`w-7 h-7 rounded-sm border-2 ${
                  flatTheme === colorKey ? "border-white scale-110" : "border-transparent"
                } transition-all`}
              />
            ))}
          </div>
        </header>

        {/* Hero Section (Zero Shadows, Pure Color Block) */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} items-center`}>
          <div
            style={{ backgroundColor: currentTheme.dark }}
            className={`${isMobileView ? "w-full" : "col-span-8"} p-8 sm:p-10 rounded-sm text-white space-y-5 transition-colors duration-200`}
          >
            <div className="inline-block px-3 py-1 bg-black/20 text-white font-bold text-xs uppercase tracking-wider rounded-sm">
              ZERO GRADIENTS · ZERO SKEUOMORPHISM · ZERO DROP SHADOWS
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Content over decoration. Clarity over illusion.
            </h2>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
              Flat design stripped interfaces of artificial drop shadows, faux leather bevels, and simulated glossy reflections. Clean typography, bright solid color blocking, and geometric grids established digital clarity.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                style={{ backgroundColor: currentTheme.primary }}
                className="px-6 py-3 text-white font-bold text-xs uppercase tracking-widest rounded-sm hover:brightness-105 transition-all flex items-center gap-2"
              >
                <span>EXPLORE FLAT UI KIT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} bg-[#34495E] p-8 rounded-sm text-white space-y-4`}>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1ABC9C] block">
              DESIGN MANIFESTO
            </span>
            <div className="space-y-3 text-xs leading-relaxed text-slate-300">
              <p>1. Authentic digital materials: screens are two-dimensional glass, not carved wood.</p>
              <p>2. Responsive typographic hierarchy using bold sans-serif weight contrast.</p>
              <p>3. Solid color fields defining clickable interactive touch targets.</p>
            </div>
          </div>
        </section>

        {/* 3 Flat Feature Cards */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-sm bg-[#1ABC9C] text-white space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/40">COLOR BLOCK I</span>
            <h3 className="font-bold text-lg">Pure Solid Colors</h3>
            <p className="text-xs text-white/90 leading-relaxed">
              Carefully calibrated secondary pastels and primaries replacing muddy corporate grays.
            </p>
          </div>

          <div className="p-6 rounded-sm bg-[#3498DB] text-white space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/40">HIERARCHY II</span>
            <h3 className="font-bold text-lg">Crisp 2D Glyphs</h3>
            <p className="text-xs text-white/90 leading-relaxed">
              Monoline and solid vector silhouettes communicating instant semantic recognition.
            </p>
          </div>

          <div className="p-6 rounded-sm bg-[#E74C3C] text-white space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/40">GRID III</span>
            <h3 className="font-bold text-lg">Grid Orthogonality</h3>
            <p className="text-xs text-white/90 leading-relaxed">
              Disciplined Cartesian layout structure maximizing legibility on mobile viewports.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="flat-design" />
    </div>
  );
};
