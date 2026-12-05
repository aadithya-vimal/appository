"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Sparkles, 
  ArrowRight, 
  Layers, 
  Compass, 
  MoveRight 
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AsymmetricProps {
  isStandalone?: boolean;
}

export const AsymmetricalDynamicEquilibriumEditorialWebsite: React.FC<AsymmetricProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className={`relative min-h-screen bg-[#f3f4f6] text-neutral-900 font-sans antialiased selection:bg-black selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="asymmetric" isStandalone={isStandalone} />
      <div id="hero">
      {/* Asymmetrical Top Navigation */}
      <header className="border-b-2 border-black bg-white px-8 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-baseline space-x-4">
          <span className="text-3xl font-black font-serif tracking-tighter">A/</span>
          <div>
            <h1 className="text-xs font-bold uppercase tracking-widest text-neutral-900 font-mono">
              ASYMMETRY // DYNAMIC EQUILIBRIUM
            </h1>
            <p className="text-[9px] text-neutral-500 font-mono">BAUHAUS COMPOSITIONAL BALANCE</p>
          </div>
        </div>

        <div className="text-xs font-mono font-bold uppercase bg-black text-white px-4 py-1.5">
          ISSUE #42
        </div>
      </header>

      {/* Main Asymmetrical Stage */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-12">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Heavy Off-Center Mass Column (5 Cols) */}
          <div className="lg:col-span-5 bg-black text-white p-8 sm:p-12 shadow-2xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
              WEIGHT &amp; COUNTER-WEIGHT
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif font-black tracking-tight leading-none">
              Balance Without Symmetry.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
              Symmetry is static rest; asymmetry is dynamic motion. A heavy block of dark matter is balanced across the canvas by an expansive white void and sharp accents.
            </p>
          </div>

          {/* Light Extended Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-8 lg:pt-16">
            <div className="border-b-2 border-black pb-6 space-y-3">
              <span className="text-xs font-mono uppercase text-neutral-500">ESSAY 01 // TYPOGRAPHIC DISPERSION</span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-neutral-900">
                The Optical Center of Gravity
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed font-serif">
                In classical Japanese Ma and modern constructivism, spatial tension is generated when elements refuse to mirror each other. Equilibrium emerges from deliberate counter-position.
              </p>
            </div>

            <div className={`grid gap-4 text-xs font-mono ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="p-4 bg-white border border-neutral-300">
                <span className="text-neutral-400 block">PROPORTION</span>
                <strong className="text-base text-neutral-900 mt-1 block">1 : 1.618 : 3.2</strong>
              </div>
              <div className="p-4 bg-white border border-neutral-300">
                <span className="text-neutral-400 block">AXIAL ROTATION</span>
                <strong className="text-base text-neutral-900 mt-1 block">OFF-CENTER</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="asymmetric" footerNote={"© 2026 ASYMMETRY EDITORIAL // ZÜRICH & TOKYO DYNAMIC COMPOSITION"} />
    </div>
  );
};
