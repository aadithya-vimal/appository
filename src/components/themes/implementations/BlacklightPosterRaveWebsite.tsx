"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Eye, Compass, Zap, Music } from "lucide-react";

export const BlacklightPosterRaveWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080010] text-[#FAF5FF] font-mono selection:bg-[#FF1493] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF1493] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#7FFF00] hover:text-black transition-all shadow-[0_0_20px_#FF1493]"
        >
          ← APPOSITORY // VELVET-BLACKLIGHT
        </a>
      )}

      {/* Velvet flocked Day-Glo poster composition */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FF1493] bg-[#120022] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(255,20,147,0.4)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-pink-950 pb-3">
            <span className="text-[#7FFF00]">SAN FRANCISCO 1971 // VELVET FLOCKED DAY-GLO SERIGRAPHY</span>
            <span className="text-[#FF4500]">395NM BLACKLIGHT TUBE LIT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF1493] via-[#FF4500] to-[#7FFF00] drop-shadow-[0_0_30px_rgba(255,20,147,0.7)] leading-none">
            Day-Glo Velvet &amp;<br />Psychedelic Rave
          </h1>

          <p className="text-xs sm:text-sm text-pink-200/80 max-w-xl leading-relaxed font-sans font-light">
            Pitch-black nylon flocking absorbing light completely, paired with radioactive Day-Glo screenprinting pigments that explode into retina-searing psychedelic color when struck by ultraviolet blacklight rays.
          </p>
        </header>

        {/* Day-Glo Fluorescent Palette */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { ink: "ROCKET RED", color: "text-[#FF4500]", hex: "#FF4500", role: "Blazing Solar Core" },
            { ink: "SIGNAL GREEN", color: "text-[#7FFF00]", hex: "#7FFF00", role: "Optic Nerve Vibration" },
            { ink: "AURORA PINK", color: "text-[#FF1493]", hex: "#FF1493", role: "Hypnotic Vortex Halos" },
            { ink: "HORIZON BLUE", color: "text-[#00F0FF]", hex: "#00F0FF", role: "Celestial Space Ribbons" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#18002E] border-2 border-pink-950 space-y-1 shadow-[0_0_15px_rgba(255,20,147,0.2)]">
              <div className={`text-sm font-black uppercase ${item.color}`}>{item.ink}</div>
              <div className="text-xs font-bold text-white">{item.hex}</div>
              <div className="text-[10px] text-pink-300/60 font-sans">{item.role}</div>
            </div>
          ))}
        </div>

        {/* 1970s Blacklight Counterculture */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              item: "ELECTROSTATIC VELVET FLOCKING",
              desc: "Millions of microscopic dyed rayon fibers charged with high voltage to stand vertically in adhesive glue, creating deep light-swallowing black borders.",
            },
            {
              item: "RETINAL VIBRATION EFFECT",
              desc: "Juxtaposing saturated Day-Glo pink against Day-Glo green, forcing the human eye's lens to rapidly refocus and perceive pulsating motion.",
            },
            {
              item: "UNDERGROUND RAVE CULTURE",
              desc: "Body paint, illuminated tapestries, and bass frequencies vibrating through warehouses illuminated purely by longwave Wood's tubes.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#18002E] border border-pink-900/50 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.item}</h3>
              <p className="text-xs text-pink-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-pink-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-pink-400/50 uppercase tracking-widest font-bold">
          <span>NATIONAL POSTER SERVICE ARCHIVE // SAN FRANCISCO HASHBURY</span>
          <span>TURN ON, TUNE IN, DROP IN UNDER THE BLACKLIGHT</span>
        </footer>
      </div>
    </div>
  );
};
