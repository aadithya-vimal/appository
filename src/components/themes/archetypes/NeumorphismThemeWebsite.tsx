"use client";

import React, { useState } from "react";
import { Volume2, Play, Pause, Disc, Power, Sparkles, Sliders } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface NeumorphismThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const NeumorphismThemeWebsite: React.FC<NeumorphismThemeWebsiteProps> = ({
  themeName = "Neumorphism",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState(false);
  const [dialValue, setDialValue] = useState(64);
  const [activeToggle, setActiveToggle] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#E0E5EC] text-[#4D5B7C] font-sans selection:bg-[#99A8BC] selection:text-white overflow-x-hidden text-left p-6 sm:p-12">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-2 bg-[#E0E5EC] rounded-xl shadow-[-4px_-4px_8px_rgba(255,255,255,0.9),4px_4px_8px_rgba(163,177,198,0.6)] hover:shadow-[-2px_-2px_4px_rgba(255,255,255,0.9),2px_2px_4px_rgba(163,177,198,0.6)] text-[#4D5B7C] text-xs font-bold transition-all"
        >
          ← Appository
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-10">
        {/* Soft UI Header */}
        <header className="p-6 rounded-2xl bg-[#E0E5EC] shadow-[-6px_-6px_12px_rgba(255,255,255,0.8),6px_6px_12px_rgba(163,177,198,0.6)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E0E5EC] shadow-[-3px_-3px_6px_rgba(255,255,255,0.8),3px_3px_6px_rgba(163,177,198,0.6)] flex items-center justify-center text-blue-500">
              <Disc className={`w-5 h-5 ${isPlaying ? "animate-spin" : ""}`} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#313B4D] tracking-tight">{themeName}</h1>
              <span className="text-xs text-[#7D8DA6]">Tactile Physical Audio Surface</span>
            </div>
          </div>

          <button
            onClick={() => setActiveToggle(!activeToggle)}
            className={`w-12 h-6 rounded-full p-1 transition-all ${
              activeToggle
                ? "bg-[#E0E5EC] shadow-[inset_2px_2px_5px_rgba(163,177,198,0.7),inset_-2px_-2px_5px_rgba(255,255,255,0.9)]"
                : "bg-[#E0E5EC] shadow-[-2px_-2px_5px_rgba(255,255,255,0.9),2px_2px_5px_rgba(163,177,198,0.6)]"
            }`}
          >
            <div className={`w-4 h-4 rounded-full bg-blue-500 transition-transform ${activeToggle ? "translate-x-6" : "translate-x-0"}`} />
          </button>
        </header>

        {/* Tactile Hardware Player Console */}
        <div className={`p-8 rounded-3xl bg-[#E0E5EC] shadow-[-10px_-10px_20px_rgba(255,255,255,0.9),10px_10px_20px_rgba(163,177,198,0.6)] grid gap-8 items-center ${isMobileView ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}>
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">Dual-Shadow Physics</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#313B4D]">
              Physical extruded depth without hard outlines.
            </h2>
            <p className="text-xs sm:text-sm text-[#6C7A9C] leading-relaxed">
              Components emerge organically from the background plane using dual light sources: top-left specular illumination and bottom-right ambient drop occlusion.
            </p>

            {/* Slider Control */}
            <div className="pt-2 space-y-2">
              <div className="flex justify-between text-xs font-bold text-[#4D5B7C]">
                <span>Surface Extrusion Level</span>
                <span>{dialValue}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={dialValue}
                onChange={(e) => setDialValue(Number(e.target.value))}
                className="w-full h-3 rounded-full bg-[#E0E5EC] shadow-[inset_2px_2px_4px_rgba(163,177,198,0.7),inset_-2px_-2px_4px_rgba(255,255,255,0.9)] appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          {/* Interactive Play Button Console */}
          <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[#E0E5EC] shadow-[inset_4px_4px_8px_rgba(163,177,198,0.5),inset_-4px_-4px_8px_rgba(255,255,255,0.8)] space-y-6">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`w-24 h-24 rounded-full bg-[#E0E5EC] flex items-center justify-center transition-all ${
                isPlaying
                  ? "shadow-[inset_4px_4px_8px_rgba(163,177,198,0.7),inset_-4px_-4px_8px_rgba(255,255,255,0.9)] text-blue-600"
                  : "shadow-[-6px_-6px_14px_rgba(255,255,255,0.9),6px_6px_14px_rgba(163,177,198,0.6)] text-[#4D5B7C] hover:scale-105"
              }`}
            >
              {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
            </button>
            <span className="text-xs font-bold uppercase tracking-wider text-[#7D8DA6]">
              {isPlaying ? "Analog Stream Playing" : "Tap Disc to Engage"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
