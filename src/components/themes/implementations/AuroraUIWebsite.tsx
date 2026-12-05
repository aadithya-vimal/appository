"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Moon, Sun, Wind, Waves, Compass, ArrowRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AuroraUIWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [auroraPreset, setAuroraPreset] = useState<"borealis" | "solar" | "nebula">("borealis");
  const [glowIntensity, setGlowIntensity] = useState<number>(85);

  const presets = {
    borealis: {
      from: "from-[#10B981]",
      via: "via-[#06B6D4]",
      to: "to-[#8B5CF6]",
      title: "Aurora Borealis",
      accent: "#10B981",
      orb1: "bg-[#10B981]/40",
      orb2: "bg-[#06B6D4]/40",
    },
    solar: {
      from: "from-[#F59E0B]",
      via: "via-[#EF4444]",
      to: "to-[#EC4899]",
      title: "Solar Flare",
      accent: "#F59E0B",
      orb1: "bg-[#F59E0B]/40",
      orb2: "bg-[#EC4899]/40",
    },
    nebula: {
      from: "from-[#8B5CF6]",
      via: "via-[#EC4899]",
      to: "to-[#3B82F6]",
      title: "Deep Nebula",
      accent: "#C084FC",
      orb1: "bg-[#8B5CF6]/40",
      orb2: "bg-[#3B82F6]/40",
    },
  };

  const current = presets[auroraPreset];

  return (
    <div className="relative min-h-screen w-full bg-[#04060E] text-[#F1F5F9] font-sans selection:bg-[#06B6D4] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="aurora-ui" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Animated Ethereal Spectral Aurora Light Fields (CSS blur orbs) */}
      <div
        style={{ opacity: glowIntensity / 100 }}
        className="absolute inset-0 overflow-hidden pointer-events-none transition-opacity duration-300"
      >
        <div className={`absolute -top-32 -left-32 w-96 h-96 sm:w-[500px] sm:h-[500px] rounded-full ${current.orb1} blur-[120px] animate-pulse duration-[6000ms]`} />
        <div className={`absolute top-1/3 -right-32 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full ${current.orb2} blur-[140px] animate-pulse duration-[8000ms]`} />
        <div className="absolute -bottom-32 left-1/4 w-96 h-96 sm:w-[550px] sm:h-[550px] rounded-full bg-[#8B5CF6]/30 blur-[130px] animate-pulse duration-[7000ms]" />
      </div>

      {/* Floating Standalone Return Button */}

      {/* Main Aurora Glass Container */}
      <div className="max-w-5xl mx-auto space-y-10 relative z-10">
        {/* Top Header */}
        <header className="p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.37)] flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#06B6D4]" />
              <span className="text-xs font-mono text-[#06B6D4] font-bold uppercase tracking-widest">
                SPECTRAL GRADIENTS · AMBIENT COMPUTING
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-1">
              Aurora UI Light Engine
            </h1>
          </div>

          {/* Preset Buttons */}
          <div className="flex items-center gap-2">
            {(["borealis", "solar", "nebula"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setAuroraPreset(p)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${
                  auroraPreset === p
                    ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)] scale-105"
                    : "bg-white/10 text-white/70 hover:bg-white/20"
                }`}
              >
                {presets[p].title}
              </button>
            ))}
          </div>
        </header>

        {/* Hero Section */}
        <section className={`p-8 sm:p-12 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.45)] grid gap-8 items-center ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-5`}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-cyan-300 uppercase tracking-wider">
              <Wind className="w-3.5 h-3.5" />
              <span>Organic Ethereal Color Fields</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
              Liquid light dancing across deep space.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light max-w-xl">
              Aurora UI rejects artificial geometric boundaries in favor of organic, ambient spectral color waves. Frosted glass interfaces float effortlessly above luminous light storms, creating an atmospheric, immersive digital experience.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => setGlowIntensity((g) => (g >= 100 ? 50 : g + 25))}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-white font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:brightness-110 active:scale-95 transition-all flex items-center gap-2"
              >
                <Waves className="w-4 h-4" />
                <span>INTENSITY: {glowIntensity}%</span>
              </button>
            </div>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-6 rounded-2xl bg-white/5 border border-white/15 flex flex-col items-center justify-center text-center space-y-3`}>
            <div className={`w-20 h-20 rounded-full bg-gradient-to-tr ${current.from} ${current.via} ${current.to} blur-md animate-spin duration-[10000ms]`}>
              <div className="w-full h-full rounded-full border border-white/40" />
            </div>
            <div className="text-white font-bold text-sm">Spectral Resonance</div>
            <p className="text-xs text-slate-400">Continuous non-linear atmospheric luminance gradient.</p>
          </div>
        </section>

        {/* 3 Aurora Feature Cards */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/15 space-y-2">
            <h3 className="font-bold text-base text-white">Spectral Meshes</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Multi-chromatic radial light fields blending smoothly with extreme gaussian blur radii.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/15 space-y-2">
            <h3 className="font-bold text-base text-white">High Optical Refraction</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Frosted glass panels scatter underlying spectral colors into soft ambient luminance.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/15 space-y-2">
            <h3 className="font-bold text-base text-white">Nocturnal Substrate</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Deep obsidian backgrounds maximize contrast and perceived vibrance of the color aurora.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="aurora-ui" />
    </div>
  );
};
