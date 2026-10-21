"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Eye, Heart, Palette } from "lucide-react";

export const CosmeticsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [selectedShade, setSelectedShade] = useState(0);

  const shades = [
    { name: "Velvet Crimson", hex: "#9E001B", finish: "Ultra-Matte" },
    { name: "Champagne Glow", hex: "#E8C88B", finish: "Liquid Metallic" },
    { name: "Smoked Plum", hex: "#5C2040", finish: "Satin Cream" },
    { name: "Terracotta Nude", hex: "#B85D43", finish: "Velvet Soft" },
    { name: "Midnight Obsidian", hex: "#1C1B1F", finish: "Vinyl Gloss" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#0D0D11] text-[#F3F4F6] font-sans selection:bg-[#9E001B] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#9E001B] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(158,0,27,0.7)]"
        >
          ← APPOSITORY // COLOR-COSMETICS
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-neutral-800 rounded-3xl bg-[#17171E] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-mono text-[#F4D06F] uppercase tracking-[0.3em] font-bold border-b border-neutral-800 pb-3">
            <span>PRO ARTISTRY PIGMENT LAB // 50 INCLUSIVE SHADES</span>
            <span>HIGH-IMPACT CHROMATIC PAYOFF</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            High Pigment &amp;<br /><span className="text-[#9E001B]">Velvet Matte</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-light">
            Micro-milled saturated pigments, weightless 16-hour transfer-proof wear, multidimensional duochrome highlighters, and runway-tested color performance.
          </p>
        </header>

        {/* Interactive Shade Selector */}
        <div className="border border-neutral-800 rounded-3xl bg-[#14141B] p-8 space-y-6">
          <span className="text-xs font-mono text-[#F4D06F] uppercase tracking-wider block font-bold">
            PRO COLOR SWATCH BAR // CLICK TO TEST
          </span>

          <div className="flex flex-wrap gap-4">
            {shades.map((shade, i) => (
              <button
                key={i}
                onClick={() => setSelectedShade(i)}
                className={`px-4 py-3 rounded-xl border-2 flex items-center gap-3 transition-all ${
                  selectedShade === i ? "border-white bg-[#22222D]" : "border-neutral-800 bg-[#17171E] hover:border-neutral-600"
                }`}
              >
                <div
                  className="w-6 h-6 rounded-full shadow-inner border border-white/20"
                  style={{ backgroundColor: shade.hex }}
                />
                <div className="text-left">
                  <div className="text-xs font-bold text-white uppercase">{shade.name}</div>
                  <div className="text-[10px] text-neutral-400 font-mono">{shade.finish}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Cosmetic Formulas */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Weightless Fluid Foundation",
              coverage: "Full Buildable Coverage",
              desc: "Flexible elastomer polymers that move naturally with facial expressions without creasing or settling into pores.",
            },
            {
              title: "Chromatic Duochrome Pigment",
              coverage: "Multidimensional Shift",
              desc: "Interference mica flakes shifting from emerald green to rich aubergine purple as light catches the eyelid angle.",
            },
            {
              title: "Lip Sculpt Contour Bullet",
              coverage: "Architectural Precision Tip",
              desc: "Diamond-chiseled bullet edge allowing exact lip lining without requiring separate wooden contour pencils.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#17171E] border border-neutral-800 space-y-2">
              <span className="text-[10px] font-mono text-[#9E001B] font-bold uppercase block">
                {card.coverage}
              </span>
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>OPHTHALMOLOGIST &amp; DERMATOLOGIST TESTED</span>
          <span>LONG-WEAR 16-HOUR RESISTANCE TEST: CERTIFIED</span>
        </footer>
      </div>
    </div>
  );
};
