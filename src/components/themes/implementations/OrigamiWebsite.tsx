"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, ChevronRight, Sparkles, Scissors, Eye } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const OrigamiWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [foldStep, setFoldStep] = useState<number>(1);
  const [paperColor, setPaperColor] = useState<string>("vermillion");

  const colorPalettes = {
    vermillion: { bg: "bg-[#E11D48]", light: "bg-[#FB7185]", text: "text-[#BE123C]", border: "border-[#E11D48]" },
    indigo: { bg: "bg-[#1D4ED8]", light: "bg-[#60A5FA]", text: "text-[#1E40AF]", border: "border-[#1D4ED8]" },
    emerald: { bg: "bg-[#059669]", light: "bg-[#34D399]", text: "text-[#047857]", border: "border-[#059669]" },
    gold: { bg: "bg-[#D97706]", light: "bg-[#FBBF24]", text: "text-[#B45309]", border: "border-[#D97706]" },
  };

  const currentPal = colorPalettes[paperColor as keyof typeof colorPalettes];

  const steps = [
    { step: 1, name: "Initial Square Blank", instruction: "Crisp 15x15cm square washi paper placed diagonal face-down." },
    { step: 2, name: "Valley Crease Diagonals", instruction: "Fold opposing corners to create intersecting valley crease axes." },
    { step: 3, name: "Preliminary Waterbomb Base", instruction: "Collapse horizontal valley folds into a compact 4-flap triangular base." },
    { step: 4, name: "Orizuru Crane Wing Inversion", instruction: "Reverse petal fold flaps upward to complete the classical Japanese crane wings." },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#F7F5EE] text-[#292524] font-sans selection:bg-[#E11D48] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="paper-cut" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Floating Standalone Return Button */}

      {/* Main Origami Geometric Atelier Frame */}
      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        {/* Top Header */}
        <header className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#E7E5DF] shadow-[0_10px_30px_rgba(0,0,0,0.04)] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#E11D48] font-bold uppercase tracking-widest">
                FOLDED PAPER GEOMETRY · ORIZURU
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-serif font-black tracking-tight text-[#1C1917] mt-1">
              Origami Paper Architecture
            </h1>
            <p className="text-xs text-[#78716C] font-serif italic mt-1">
              "Transforming flat planar sheets into three-dimensional sculptures through pure geometric tension."
            </p>
          </div>

          {/* Paper Color Swatches */}
          <div className="flex items-center gap-2">
            {(["vermillion", "indigo", "emerald", "gold"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setPaperColor(c)}
                className={`w-6 h-6 rounded-full ${colorPalettes[c].bg} border-2 ${
                  paperColor === c ? "border-black scale-110 shadow-md" : "border-transparent"
                } transition-all`}
              />
            ))}
          </div>
        </header>

        {/* 3D Folded Paper Facet Simulation Banner */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} items-center`}>
          {/* Visual Folded Paper Facet Crane Canvas (6 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-6"} p-8 rounded-2xl bg-[#FFFDF9] border border-[#E7E5DF] shadow-lg flex flex-col items-center justify-center min-h-[320px] relative overflow-hidden`}>
            {/* Mountain & Valley Fold Lines Simulation */}
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Triangular Facets simulating 3D folded paper */}
              <div
                style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
                className={`w-48 h-48 ${currentPal.bg} shadow-md transition-all duration-500 ${
                  foldStep >= 2 ? "rotate-45" : ""
                } ${foldStep >= 4 ? "scale-90 rotate-12" : ""}`}
              />
              <div
                style={{ clipPath: "polygon(50% 100%, 0% 0%, 100% 0%)" }}
                className={`absolute w-44 h-44 ${currentPal.light} opacity-90 transition-all duration-500 ${
                  foldStep >= 3 ? "rotate-90 scale-95" : ""
                }`}
              />

              {/* Crease dashed lines */}
              <div className="absolute inset-x-0 top-1/2 border-b border-dashed border-white/70" />
              <div className="absolute inset-y-0 left-1/2 border-r border-dashed border-white/70" />
            </div>

            <div className="mt-4 text-center space-y-1">
              <span className="text-xs font-mono font-bold text-[#E11D48] uppercase">
                CURRENT STAGE: {steps[foldStep - 1].name}
              </span>
              <p className="text-xs text-[#78716C] max-w-sm">
                {steps[foldStep - 1].instruction}
              </p>
            </div>
          </div>

          {/* Interactive Folding Controls & Principles (6 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-6"} space-y-5`}>
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A8A29E]">
                CREASE LOGIC · MIURA-ORI MATHEMATICS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-[#1C1917]">
                Zero Cuts. Zero Adhesive. Pure Crease Equilibrium.
              </h2>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                Origami establishes spatial form purely through paper tension. Mountain folds deflect light upwards; valley folds cast deep geometric shadows across the cardstock.
              </p>
            </div>

            {/* Stepper Navigation */}
            <div className="pt-2 flex flex-wrap gap-2">
              {[1, 2, 3, 4].map((s) => (
                <button
                  key={s}
                  onClick={() => setFoldStep(s)}
                  className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all ${
                    foldStep === s
                      ? `${currentPal.bg} text-white shadow-md`
                      : "bg-[#E7E5DF] text-[#57534E] hover:bg-[#D6D3CD]"
                  }`}
                >
                  STEP 0{s}
                </button>
              ))}
            </div>

            <button
              onClick={() => setFoldStep((s) => (s >= 4 ? 1 : s + 1))}
              className={`px-6 py-3 rounded-xl ${currentPal.bg} hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all flex items-center gap-2`}
            >
              <span>{foldStep >= 4 ? "RESET TO FLAT SHEET" : "ADVANCE TO NEXT CREASE"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* 3 Paper Specimen Cards */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 rounded-xl bg-[#FFFDF9] border border-[#E7E5DF] shadow-sm space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#E11D48] uppercase">SUBSTRATE 01</span>
            <h4 className="font-serif font-bold text-base text-[#1C1917]">Echizen Washi Paper</h4>
            <p className="text-xs text-[#78716C] leading-relaxed">
              Long mulberry fibers harvested in Fukui Prefecture providing immense crease memory and tear resistance.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#FFFDF9] border border-[#E7E5DF] shadow-sm space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#E11D48] uppercase">GEOMETRY 02</span>
            <h4 className="font-serif font-bold text-base text-[#1C1917]">Miura Map Fold</h4>
            <p className="text-xs text-[#78716C] leading-relaxed">
              Rigid origami tessellation allowing a two-dimensional surface to expand and contract with a single pull.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#FFFDF9] border border-[#E7E5DF] shadow-sm space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#E11D48] uppercase">TRADITION 03</span>
            <h4 className="font-serif font-bold text-base text-[#1C1917]">Senbazuru Crane Prayer</h4>
            <p className="text-xs text-[#78716C] leading-relaxed">
              One thousand paper cranes strung on threads as a physical meditation of peace and resilient recovery.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="paper-cut" />
    </div>
  );
};
