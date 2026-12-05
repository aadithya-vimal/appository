"use client";

import React, { useState } from "react";
import { Zap, Star, ArrowUpRight, Sparkles, Check, Heart, Shield, Terminal } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NeoBrutalismThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const NeoBrutalismThemeWebsite: React.FC<NeoBrutalismThemeWebsiteProps> = ({
  themeName = "Neo-Brutalism",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [likes, setLikes] = useState(42);
  const [activeTab, setActiveTab] = useState("features");

  return (
    <div className="relative min-h-screen w-full bg-[#FEF08A] text-black font-sans selection:bg-[#F472B6] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="neo-brutalism" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Floating Standalone Return Button */}

      {/* Main Neo-Brutalist Frame */}
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Navigation Bar */}
        <header className="bg-white border-3 border-black p-4 sm:p-5 shadow-[5px_5px_0px_#000] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#F472B6] border-2 border-black flex items-center justify-center font-black text-base shadow-[2px_2px_0px_#000]">
              NB
            </div>
            <span className="font-black text-xl tracking-tight uppercase">{themeName}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLikes((l) => l + 1)}
              className="px-3.5 py-1.5 bg-[#67E8F9] border-2 border-black shadow-[3px_3px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#000] text-xs font-black uppercase flex items-center gap-1.5 transition-all"
            >
              <Heart className="w-3.5 h-3.5 fill-current text-red-500" />
              <span>{likes} VIBES</span>
            </button>
            <button className="px-4 py-1.5 bg-[#A7F3D0] border-2 border-black shadow-[3px_3px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0px_#000] text-xs font-black uppercase transition-all">
              EXPLORE ↗
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-white border-3 border-black p-6 sm:p-12 shadow-[6px_6px_0px_#000] text-left relative overflow-hidden">
          <div className="inline-block bg-[#F472B6] border-2 border-black px-3 py-1 text-xs font-black uppercase tracking-wider mb-4 shadow-[3px_3px_0px_#000]">
            NO SUBTLE GRADIENTS • NO BLUR • PURE HIGH VOLTAGE
          </div>

          <h1 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-6xl"} font-black tracking-tight leading-tight uppercase`}>
            Raw Structure. <br />
            <span className="bg-[#67E8F9] px-2 py-0.5 border-2 border-black inline-block mt-2 shadow-[4px_4px_0px_#000]">
              Unapologetic Form.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-base font-bold text-gray-800 max-w-2xl leading-relaxed">
            High-contrast solid borders, zero-blur drop shadows, and saturated color blocking create immediate digital impact that commands user attention.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-[#A7F3D0] border-3 border-black font-black text-sm uppercase shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#000] transition-all flex items-center gap-2">
              <span>GET DESIGN TOKENS</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button className="px-6 py-3 bg-white border-3 border-black font-black text-sm uppercase shadow-[4px_4px_0px_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0px_#000] transition-all">
              INSPECT GRID
            </button>
          </div>
        </section>

        {/* Feature Cards Grid */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
          <div className="bg-[#67E8F9] border-3 border-black p-6 shadow-[5px_5px_0px_#000]">
            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center font-black mb-4 shadow-[2px_2px_0px_#000]">
              01
            </div>
            <h3 className="font-black text-lg uppercase">Hard Drop Shadows</h3>
            <p className="mt-2 text-xs font-bold leading-relaxed text-gray-900">
              Zero blur gaussian filtering. Clean 5px offset solid black blocks simulate physical card elevation.
            </p>
          </div>

          <div className="bg-[#F472B6] border-3 border-black p-6 shadow-[5px_5px_0px_#000]">
            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center font-black mb-4 shadow-[2px_2px_0px_#000]">
              02
            </div>
            <h3 className="font-black text-lg uppercase">3px Solid Strokes</h3>
            <p className="mt-2 text-xs font-bold leading-relaxed text-gray-900">
              Thick boundaries ensure extreme legibility and physical graphic separation across any background.
            </p>
          </div>

          <div className="bg-[#A7F3D0] border-3 border-black p-6 shadow-[5px_5px_0px_#000]">
            <div className="w-10 h-10 bg-white border-2 border-black flex items-center justify-center font-black mb-4 shadow-[2px_2px_0px_#000]">
              03
            </div>
            <h3 className="font-black text-lg uppercase">Saturated Color Fields</h3>
            <p className="mt-2 text-xs font-bold leading-relaxed text-gray-900">
              Vibrant pastels paired with aggressive black outlines deliver modern youth-culture energy.
            </p>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="neo-brutalism" />
    </div>
  );
};
