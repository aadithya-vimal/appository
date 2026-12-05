"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Heart, Smile, Palette, ArrowRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ClaymorphismWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [squishCount, setSquishCount] = useState(88);
  const [clayGlaze, setClayGlaze] = useState<"peach" | "mint" | "lavender">("peach");

  const glazePalettes = {
    peach: {
      bg: "bg-[#FFF7ED]",
      card: "bg-[#FED7AA]",
      text: "text-[#9A3412]",
      accent: "bg-[#FB923C]",
      shadow: "shadow-[inset_-8px_-8px_16px_rgba(154,52,18,0.2),inset_8px_8px_16px_rgba(255,255,255,0.8),12px_16px_28px_rgba(154,52,18,0.1)]",
      btnShadow: "shadow-[inset_-4px_-4px_8px_rgba(154,52,18,0.3),inset_4px_4px_8px_rgba(255,255,255,0.8),6px_8px_16px_rgba(154,52,18,0.15)]",
    },
    mint: {
      bg: "bg-[#F0FDF4]",
      card: "bg-[#BBF7D0]",
      text: "text-[#166534]",
      accent: "bg-[#4ADE80]",
      shadow: "shadow-[inset_-8px_-8px_16px_rgba(22,101,52,0.2),inset_8px_8px_16px_rgba(255,255,255,0.8),12px_16px_28px_rgba(22,101,52,0.1)]",
      btnShadow: "shadow-[inset_-4px_-4px_8px_rgba(22,101,52,0.3),inset_4px_4px_8px_rgba(255,255,255,0.8),6px_8px_16px_rgba(22,101,52,0.15)]",
    },
    lavender: {
      bg: "bg-[#FAF5FF]",
      card: "bg-[#E9D5FF]",
      text: "text-[#6B21A8]",
      accent: "bg-[#C084FC]",
      shadow: "shadow-[inset_-8px_-8px_16px_rgba(107,33,168,0.2),inset_8px_8px_16px_rgba(255,255,255,0.8),12px_16px_28px_rgba(107,33,168,0.1)]",
      btnShadow: "shadow-[inset_-4px_-4px_8px_rgba(107,33,168,0.3),inset_4px_4px_8px_rgba(255,255,255,0.8),6px_8px_16px_rgba(107,33,168,0.15)]",
    },
  };

  const currentGlaze = glazePalettes[clayGlaze];

  return (
    <div className={`relative min-h-screen w-full ${currentGlaze.bg} ${currentGlaze.text} font-sans selection:bg-[#FB923C] selection:text-white overflow-x-clip text-left transition-colors duration-300`}>
      <ThemeNavbar slug="claymorphism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Floating Standalone Return Button */}

      {/* Main Claymorphic Canvas Frame */}
      <div className="max-w-5xl mx-auto space-y-10 relative z-10">
        {/* Top Header */}
        <header className={`p-6 sm:p-8 rounded-[32px] ${currentGlaze.card} ${currentGlaze.shadow} flex flex-wrap items-center justify-between gap-4 transition-all duration-300`}>
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest opacity-80 block">
              TACTILE 3D SCULPTURE · INFLATED UI
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
              Claymorphism 3D Studio
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {(["peach", "mint", "lavender"] as const).map((g) => (
              <button
                key={g}
                onClick={() => setClayGlaze(g)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${
                  clayGlaze === g
                    ? "bg-white text-black shadow-md scale-105"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </header>

        {/* Big Inflated Clay Hero Section */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} items-center`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} p-8 sm:p-12 rounded-[40px] ${currentGlaze.card} ${currentGlaze.shadow} space-y-5 transition-all duration-300`}>
            <div className="inline-block px-4 py-1.5 rounded-full bg-white/70 font-black text-xs uppercase tracking-wider shadow-sm">
              DUAL INNER SHADOW DEPTH · PILLOWY VOLUMES
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Squishy, friendly, touchable geometry.
            </h2>

            <p className="text-sm sm:text-base opacity-90 leading-relaxed font-medium max-w-xl">
              Claymorphism combines heavy border-radii with dual inner shadows and soft outer diffuse occlusion to make 2D flat screens feel like inflated rubberized clay sculptures that beg to be pressed.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => setSquishCount((c) => c + 1)}
                className={`px-8 py-4 rounded-full ${currentGlaze.accent} text-white font-black text-xs uppercase tracking-wider ${currentGlaze.btnShadow} active:scale-90 transition-transform flex items-center gap-2`}
              >
                <Smile className="w-4 h-4" />
                <span>SQUISH CLAY ({squishCount})</span>
              </button>
            </div>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-8 rounded-[36px] ${currentGlaze.card} ${currentGlaze.shadow} flex flex-col items-center justify-center text-center space-y-3 transition-all duration-300`}>
            <Heart className="w-16 h-16 fill-current animate-pulse" />
            <div className="font-black text-xl">100% Tactile</div>
            <p className="text-xs opacity-80 font-medium">
              Inner highlight top-left + Inner dark bottom-right creates rounded volumetric inflation.
            </p>
          </div>
        </section>

        {/* 3 Clay Cards Grid */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className={`p-6 rounded-[28px] ${currentGlaze.card} ${currentGlaze.shadow} space-y-2 transition-all duration-300`}>
            <h3 className="font-black text-lg">Pillowy Surfaces</h3>
            <p className="text-xs opacity-80 leading-relaxed font-medium">
              Rounded curves eliminate threatening sharp corners in favor of warm, inviting toy forms.
            </p>
          </div>

          <div className={`p-6 rounded-[28px] ${currentGlaze.card} ${currentGlaze.shadow} space-y-2 transition-all duration-300`}>
            <h3 className="font-black text-lg">Inner Depth Lighting</h3>
            <p className="text-xs opacity-80 leading-relaxed font-medium">
              Two inset box-shadows model physical light wrapping softly around a curved organic mass.
            </p>
          </div>

          <div className={`p-6 rounded-[28px] ${currentGlaze.card} ${currentGlaze.shadow} space-y-2 transition-all duration-300`}>
            <h3 className="font-black text-lg">Satisfying Elasticity</h3>
            <p className="text-xs opacity-80 leading-relaxed font-medium">
              Microinteractions depress the volume under the user's cursor as if molding actual soft clay.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="claymorphism" />
    </div>
  );
};
