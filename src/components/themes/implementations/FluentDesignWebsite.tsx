"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { LayoutGrid, Compass, Layers, Monitor, Sliders, Sparkles, Folder, ArrowRight } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const FluentDesignWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [acrylicOpacity, setAcrylicOpacity] = useState<number>(75);
  const [activeNav, setActiveNav] = useState<string>("overview");

  return (
    <div className="relative min-h-screen w-full bg-[#1C1F26] text-[#FFFFFF] font-sans selection:bg-[#0078D4] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="fluent-design" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">
      {/* Fluent Mica / Aurora Desktop Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1C1F26] via-[#162B40] to-[#251A38] pointer-events-none" />

      {/* Floating Standalone Return Button */}

      {/* Main Windows Fluent Shell */}
      <div className="max-w-5xl mx-auto rounded-xl bg-[#202020]/60 backdrop-blur-3xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden relative z-10 space-y-8 p-6 sm:p-10">
        {/* Top Windows Ribbon Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#0078D4] flex items-center justify-center text-white shadow-[0_0_15px_rgba(0,120,212,0.6)]">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-[#0078D4] font-bold uppercase tracking-wider block">
                MICROSOFT FLUENT SYSTEM · ACRYLIC & REVEAL
              </span>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                Fluent Design Workspace
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={() => setAcrylicOpacity((o) => (o >= 90 ? 50 : o + 20))}
              className="px-3.5 py-1.5 rounded bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium transition-all"
            >
              ACRYLIC BLUR: {acrylicOpacity}%
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} items-center`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4`}>
            <div className="inline-block px-3 py-1 rounded-full bg-[#0078D4]/20 border border-[#0078D4]/40 text-[#60A5FA] text-xs font-semibold">
              Light · Depth · Motion · Material · Scale
            </div>

            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Harmonious digital physics rooted in natural light.
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Fluent Design connects physical space with software. Acrylic materials reveal background context through translucent noise textures; Reveal lighting casts subtle specular rings on interactive borders following cursor movement.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button className="px-6 py-2.5 rounded-md bg-[#0078D4] hover:bg-[#106EBE] text-white text-xs font-semibold shadow-[0_2px_8px_rgba(0,120,212,0.4)] transition-all flex items-center gap-2">
                <span>EXPLORE FLUENT CONTROLS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-6 rounded-lg bg-white/5 border border-white/10 space-y-3`}>
            <span className="text-xs font-semibold text-[#60A5FA] uppercase tracking-wider block">
              ACRYLIC RECIPE
            </span>
            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>1. Background Tint (Color wash)</p>
              <p>2. Blur Filter (30px gaussian scattering)</p>
              <p>3. Noise Texture (Micro-grain dispersion)</p>
              <p>4. Specular Border (1px top-lit illumination)</p>
            </div>
          </div>
        </section>

        {/* 3 Fluent Feature Cards with Reveal Borders */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 transition-all shadow-sm space-y-2">
            <h3 className="text-base font-semibold text-white">Reveal Highlight</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Subtle illumination glows around the cursor to guide the eye across adjacent interactive items.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 transition-all shadow-sm space-y-2">
            <h3 className="text-base font-semibold text-white">Connected Animations</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Elements smoothly morph from thumbnail cards into full-page views preserving cognitive flow.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/30 transition-all shadow-sm space-y-2">
            <h3 className="text-base font-semibold text-white">Mica Material Substrate</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Dynamic surface matching the user's desktop wallpaper color palette with extreme efficiency.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="fluent-design" />
    </div>
  );
};
