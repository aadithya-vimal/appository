"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sliders, Compass, Sparkles } from "lucide-react";

export const EarthTonesWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedChip, setSelectedChip] = useState(0);

  const swatches = [
    { name: "Raw Sienna", hex: "#A0522D", lrv: "18%", desc: "Naturally occurring yellow-brown iron oxide earth pigment from Tuscany." },
    { name: "Burnt Ochre", hex: "#C68B59", lrv: "32%", desc: "Calcined hydrated iron hydroxide mined from French limestone quarries in Roussillon." },
    { name: "Forest Olive", hex: "#556B2F", lrv: "22%", desc: "Muted herbaceous green evoking evergreen needles and mountain moss." },
    { name: "Warm Taupe", hex: "#877C74", lrv: "28%", desc: "Balanced mineral gray-brown echoing weathered driftwood and river stones." },
    { name: "Sediment Bone", hex: "#E8E2D5", lrv: "64%", desc: "Gentle calcareous white capturing dry desert chalk and limestone silt." },
    { name: "Deep Umber", hex: "#4A3B32", lrv: "12%", desc: "Manganese-rich dark brown earth traditionally sourced from Cyprus." },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#F7F5F0] text-[#3D352E] font-sans selection:bg-[#A0522D] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#A0522D] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#3D352E] transition-all shadow-md"
        >
          ← APPOSITORY // EARTH-PALETTE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-[#D8D2C6] rounded-3xl bg-white p-8 sm:p-14 space-y-4 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#826644] uppercase tracking-widest font-bold border-b border-[#EDE8DE] pb-3">
            <span>ARCHITECTURAL MINERAL SPECIFIER // HISTORIC EARTH PIGMENTS</span>
            <span>NATURAL IRON OXIDES</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-light tracking-tight text-[#3D352E]">
            Earth Tones Palette
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Naturally balanced mineral pigment chips, iron oxide color fastness, light reflectance values (LRV), and timeless grounding earthen palettes.
          </p>
        </header>

        {/* Color Swatch Cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-3"}`}>
          {swatches.map((swatch, i) => (
            <button
              key={i}
              onClick={() => setSelectedChip(i)}
              className={`p-4 rounded-2xl bg-white border-2 text-left space-y-3 transition-all ${
                selectedChip === i ? "border-[#3D352E] shadow-md" : "border-[#E0DACE] hover:border-[#A0522D]"
              }`}
            >
              {/* Swatch color block */}
              <div
                className="h-28 rounded-xl shadow-inner border border-black/10"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm text-[#3D352E]">{swatch.name}</span>
                  <span className="text-[10px] font-mono text-neutral-500 font-bold">LRV {swatch.lrv}</span>
                </div>
                <div className="text-xs font-mono text-neutral-400">{swatch.hex}</div>
                <p className="text-[11px] text-neutral-500 leading-normal pt-1">{swatch.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <footer className="border-t border-[#D8D2C6] pt-4 flex flex-wrap justify-between text-xs text-[#826644] uppercase tracking-widest font-mono font-bold">
          <span>MINERAL PIGMENTS DO NOT FADE UNDER UV SUNLIGHT</span>
          <span>CALCIUM CARBONATE &amp; SILICA MATTE BINDER</span>
        </footer>
      </div>
    </div>
  );
};
