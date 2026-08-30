"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Sparkles, Star, Heart, Check, ArrowRight } from "lucide-react";

interface Web20WebsiteProps {
  isStandalone?: boolean;
}

export const Web20Website: React.FC<Web20WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EBF4FA] text-[#1E3A5F] font-sans selection:bg-[#7ED957] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-1.5 rounded-full bg-gradient-to-b from-[#7ED957] to-[#55AE2B] border-2 border-white text-white text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-[0_4px_8px_rgba(0,0,0,0.2)]"
        >
          ← APPOSITORY // WEB 2.0
        </a>
      )}

      {/* Subtle Striped Diagonal Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#D9ECF7_25%,transparent_25%,transparent_50%,#D9ECF7_50%,#D9ECF7_75%,transparent_75%,transparent)] bg-[size:20px_20px] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[32px] bg-gradient-to-b from-white via-[#F0F8FF] to-[#D9ECF7] border-4 border-white shadow-[0_15px_30px_rgba(30,58,95,0.15)] space-y-4 text-center">
          <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-b from-[#FF7A00] to-[#E65100] text-white text-[11px] font-extrabold uppercase shadow-sm border border-white">
            BETA · INVITE ONLY
          </div>
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-b from-[#2B78E4] to-[#124B97] bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
            Glossy Deliciousness
          </h1>
          <p className="text-xs sm:text-sm text-[#4A6984] max-w-xl mx-auto leading-relaxed">
            Aqua glass pill buttons, diagonal reflections, high-saturation gradients, oversized rounded corners, and cheerful social bookmarking badges.
          </p>

          <div className="pt-2">
            <button className="px-8 py-3.5 rounded-full bg-gradient-to-b from-[#7ED957] via-[#65C93A] to-[#4EA626] border-2 border-white text-white font-extrabold text-sm uppercase tracking-wider shadow-[0_6px_14px_rgba(78,166,38,0.4)] hover:brightness-105 active:translate-y-0.5 transition-all">
              SIGN UP FOR FREE ▶
            </button>
          </div>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-white border-2 border-white shadow-[0_8px_16px_rgba(30,58,95,0.08)] space-y-2">
            <span className="text-[10px] font-bold text-[#FF7A00] uppercase">AESTHETIC 01</span>
            <h3 className="font-extrabold text-lg text-[#1E3A5F]">Aqua Glass Highlights</h3>
            <p className="text-xs text-[#5A7994] leading-relaxed">Semi-circular white gradient sheen simulating high-gloss convex plastic.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border-2 border-white shadow-[0_8px_16px_rgba(30,58,95,0.08)] space-y-2">
            <span className="text-[10px] font-bold text-[#2B78E4] uppercase">AESTHETIC 02</span>
            <h3 className="font-extrabold text-lg text-[#1E3A5F]">Drop Shadow Diffusion</h3>
            <p className="text-xs text-[#5A7994] leading-relaxed">Generous soft blur offsets giving cards cheerful dimensional buoyancy.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border-2 border-white shadow-[0_8px_16px_rgba(30,58,95,0.08)] space-y-2">
            <span className="text-[10px] font-bold text-[#7ED957] uppercase">AESTHETIC 03</span>
            <h3 className="font-extrabold text-lg text-[#1E3A5F]">Giant Pill Radii</h3>
            <p className="text-xs text-[#5A7994] leading-relaxed">9999px fully rounded border radiuses welcoming user clicks with friendly touch.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
