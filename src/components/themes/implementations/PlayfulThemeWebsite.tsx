"use client";

import React, { useState } from "react";
import { Smile, Sparkles, Heart, PartyPopper, ThumbsUp, Star, ArrowRight } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface PlayfulThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const PlayfulThemeWebsite: React.FC<PlayfulThemeWebsiteProps> = ({
  themeName = "Playful & Friendly",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [joyCount, setJoyCount] = useState(128);

  return (
    <div className="relative min-h-screen w-full bg-[#FFFBEB] text-[#1E293B] font-sans selection:bg-[#EC4899] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-2 bg-white rounded-full border-2 border-[#FBBF24] hover:bg-[#FBBF24] text-[#854D0E] text-xs font-black uppercase tracking-wider shadow-md transition-all flex items-center gap-1.5"
        >
          <span>← Appository</span>
        </a>
      )}

      {/* Playful Cheerful Canvas Frame */}
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Top Playful Header */}
        <header className="p-4 sm:p-6 rounded-3xl bg-white border-3 border-[#FBBF24] shadow-[0_8px_0px_#F59E0B] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#EC4899] to-[#FBBF24] flex items-center justify-center text-white shadow-sm animate-bounce duration-1000">
              <Smile className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-[#0F172A]">
                {themeName}
              </h1>
              <span className="text-xs text-[#EC4899] font-bold">
                PURE CONSUMER DELIGHT • ZERO CORPORATE GLOOM
              </span>
            </div>
          </div>

          <button
            onClick={() => setJoyCount((c) => c + 1)}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#EC4899] to-[#F43F5E] text-white font-black text-xs uppercase tracking-wider shadow-[0_4px_0px_#BE185D] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
          >
            <PartyPopper className="w-4 h-4" />
            <span>BOOST JOY ({joyCount})</span>
          </button>
        </header>

        {/* Hero Section */}
        <section className={`p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#FEF3C7] via-[#FCE7F3] to-[#E0F2FE] border-3 border-[#38BDF8] shadow-[0_12px_0px_#0284C7] grid gap-8 items-center ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-5`}>
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border-2 border-[#EC4899] text-xs font-black text-[#EC4899] uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dopamine-Infused Interface Architecture</span>
            </div>

            <h2 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-6xl"} font-black tracking-tight text-[#0F172A] leading-tight`}>
              Design that makes humans smile.
            </h2>

            <p className="text-sm sm:text-base text-[#475569] font-medium leading-relaxed max-w-xl">
              Generously rounded pill shapes, high-dopamine pastel blocks, bouncy microinteractions, and tactile toy-like buttons. We banish sterile grayscale minimalism in celebration of genuine consumer delight.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button className="px-8 py-3.5 rounded-full bg-[#EC4899] hover:bg-[#DB2777] text-white font-black text-xs uppercase tracking-wider shadow-[0_6px_0px_#9D174D] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2">
                <span>START HAPPY TRIAL ↗</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-3.5 rounded-full bg-white border-2 border-[#0F172A] text-[#0F172A] font-black text-xs uppercase tracking-wider shadow-[0_4px_0px_#0F172A] active:translate-y-1 active:shadow-none transition-all">
                EXPLORE PALETTES
              </button>
            </div>
          </div>

          <div className={`${isMobileView ? "w-full" : "col-span-4"} flex flex-col items-center justify-center p-6 bg-white rounded-3xl border-3 border-[#FBBF24] shadow-md space-y-3`}>
            <Star className="w-12 h-12 text-[#FBBF24] fill-current animate-pulse" />
            <div className="text-center">
              <div className="text-2xl font-black text-[#0F172A]">100% FUN</div>
              <div className="text-xs text-[#64748B] font-bold">Zero Dull Bureaucracy</div>
            </div>
          </div>
        </section>

        {/* 3 Playful Cards */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-3xl bg-[#FCE7F3] border-3 border-[#EC4899] shadow-[0_6px_0px_#EC4899] space-y-2">
            <h3 className="font-black text-lg text-[#831843]">Chunky Pill Shapes</h3>
            <p className="text-xs text-[#9D174D] font-medium leading-relaxed">
              Exaggerated border radii make elements feel like touchable toys rather than cold corporate tools.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-[#FEF3C7] border-3 border-[#F59E0B] shadow-[0_6px_0px_#F59E0B] space-y-2">
            <h3 className="font-black text-lg text-[#78350F]">High-Energy Colors</h3>
            <p className="text-xs text-[#92400E] font-medium leading-relaxed">
              Vibrant pastels trigger dopamine pathways and create immediate emotional affinity with users.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-[#E0F2FE] border-3 border-[#0284C7] shadow-[0_6px_0px_#0284C7] space-y-2">
            <h3 className="font-black text-lg text-[#0C4A6E]">Bouncy Physics</h3>
            <p className="text-xs text-[#0369A1] font-medium leading-relaxed">
              Spring animations and active shadow compressions deliver immediate satisfying feedback.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
