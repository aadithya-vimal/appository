"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Sun, Moon, Compass, Eye } from "lucide-react";

export const UvFluorescenceLabWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [uvMode, setUvMode] = useState<"SW" | "LW" | "DAY">("SW");

  return (
    <div className="relative min-h-screen w-full bg-[#040208] text-[#F5F3FF] font-mono selection:bg-[#8B5CF6] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#8B5CF6] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_#8B5CF6]"
        >
          ← APPOSITORY // 365NM-UV-EXCITATION
        </a>
      )}

      {/* Dark UV fluorescent chamber */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#8B5CF6] rounded-3xl bg-[#0C061A] p-8 sm:p-14 space-y-6 shadow-[0_0_45px_rgba(139,92,246,0.3)] relative">
          <div className="flex justify-between items-center text-xs text-[#8B5CF6] uppercase tracking-[0.3em] font-black border-b border-purple-950 pb-3">
            <span>FRANKLIN MINERAL MUSEUM // SHORTWAVE 254NM &amp; LONGWAVE 365NM UV</span>
            <span className="text-white">STOKES SHIFT PHOTON EMISSION</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#22C55E] via-[#8B5CF6] to-[#EF4444] drop-shadow-[0_0_25px_rgba(139,92,246,0.6)] leading-none">
                Willemite Green &amp;<br />Calcite Crimson
              </h1>
              <p className="text-xs sm:text-sm text-purple-200/80 max-w-md leading-relaxed font-sans pt-2">
                Dull ordinary gray rocks bursting into electric green and intense crimson under invisible ultraviolet excitation, shifting invisible photons into vibrant visible light.
              </p>
            </div>

            {/* UV Excitation Switch */}
            <div className="p-4 bg-[#140A2B] border border-[#8B5CF6] rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-purple-300 font-bold uppercase block">EXCITATION SOURCE</span>
              <div className="flex gap-2">
                {[
                  { key: "SW", label: "254nm Shortwave" },
                  { key: "LW", label: "365nm Longwave" },
                  { key: "DAY", label: "Daylight" },
                ].map((m) => (
                  <button
                    key={m.key}
                    onClick={() => setUvMode(m.key as any)}
                    className={`px-3 py-1.5 text-xs font-black uppercase rounded ${
                      uvMode === m.key ? "bg-[#8B5CF6] text-white" : "bg-[#1E103D] text-purple-300"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Fluorescent Mineral Specimens */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { mineral: "WILLEMITE", color: "text-[#22C55E]", glow: "Electric Neon Green", sub: "Manganese (Mn2+) Activator" },
            { mineral: "CALCITE", color: "text-[#EF4444]", glow: "Intense Orange-Red", sub: "Lead & Manganese Co-Doped" },
            { mineral: "ESPERITE", color: "text-[#EAB308]", glow: "Canary Yellow Glow", sub: "Rare Zinc Silicate" },
            { mineral: "HARDYSTONITE", color: "text-[#38BDF8]", glow: "Deep Royal Violet-Blue", sub: "Shortwave Exclusive" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0C061A] border border-purple-950 space-y-1">
              <div className={`text-sm font-black uppercase ${item.color}`}>{item.mineral}</div>
              <div className="text-xs font-bold text-white">{item.glow}</div>
              <div className="text-[10px] text-purple-400/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Photoluminescence Principles */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              principle: "STOKES SHIFT DYNAMICS",
              desc: "Higher energy UV photons are absorbed by trace activator ions, shedding partial vibrational energy before dropping back down to emit lower energy visible light.",
            },
            {
              principle: "WOOD'S GLASS FILTER",
              desc: "Barium-sodium-silicate glass containing 9% nickel oxide blocking nearly all visible light while allowing 365nm UV to pass unimpeded.",
            },
            {
              principle: "FORENSIC & GEMOLOGICAL DETECTION",
              desc: "Revealing synthetic diamond fluorescence, counterfeit currency watermarks, and invisible fluid residues with instant non-destructive clarity.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0C061A] border border-purple-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.principle}</h3>
              <p className="text-xs text-purple-300/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-purple-500/50 uppercase tracking-widest font-bold">
          <span>FRANKLIN NEW JERSEY FLUORESCENT MINERAL CAPITAL OF THE WORLD</span>
          <span>UV-INDUCED VISIBLE FLUORESCENCE ARCHIVE</span>
        </footer>
      </div>
    </div>
  );
};
