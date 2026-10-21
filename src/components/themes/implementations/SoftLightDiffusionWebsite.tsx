"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Sparkles, Sliders, Camera } from "lucide-react";

export const SoftLightDiffusionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F8F8FA] text-[#2D313A] font-sans selection:bg-[#E2E4EC] selection:text-[#2D313A] overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#2D313A] text-white text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-[#4E5463] transition-all shadow-sm"
        >
          ← APPOSITORY // SILK-DIFFUSION
        </a>
      )}

      {/* Feathered softbox gradient radiance */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-[#E2E4EB] rounded-[36px] bg-white/90 p-8 sm:p-14 space-y-6 shadow-sm">
          <div className="flex justify-between items-center text-xs font-mono text-[#6A7282] uppercase tracking-[0.3em] font-bold">
            <span>COMMERCIAL STUDIO LIGHTING // 12×12 FOOT OVERHEAD SILK SCRIM</span>
            <span className="text-[#F59E0B]">FEATHERED PENUMBRA: 100% SOFT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-[#1A1D24] leading-none">
            Silk Diffusion &amp;<br /><span className="text-[#8E95A5] font-extralight italic">Softbox Glow</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#5B6375] max-w-xl leading-relaxed font-light">
            Giant translucent silk butterfly scrims turning harsh directional studio strobes into wrapped, seamless, flattering luminance with zero harsh edge cast shadows.
          </p>
        </header>

        {/* Diffusion Modifier Principles */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              modifier: "12×12 SILK BUTTERFLY SCRIM",
              quality: "Inverse-Square Falloff Wrap",
              desc: "Suspended on heavy C-stands to scatter raw flash output evenly across the full human subject with silky porcelain skin rendering.",
            },
            {
              modifier: "BRONCOLOR PARA 220 FB",
              quality: "Parabolic Silver Focus Arc",
              desc: "Focusing tube allowing continuous adjustment from hard punchy contrast to massive wrap-around soft key light.",
            },
            {
              modifier: "TRANSLUCENT VELLUM FLAGS",
              quality: "Feathered Highlight Rolloff",
              desc: "Softening the critical boundary where bright white highlight cascades gracefully into delicate midtone gray shadows.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-[#E2E4EB] space-y-2 shadow-sm hover:border-[#8E95A5] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.quality}
              </span>
              <h3 className="text-base font-semibold text-[#1A1D24]">{item.modifier}</h3>
              <p className="text-xs text-[#5B6375] leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#E2E4EB] pt-6 flex flex-wrap justify-between text-xs font-mono text-[#8E95A5] uppercase tracking-widest font-bold">
          <span>PROFOTO HMI CONTINUOUS DAYLIGHT BALANCED EMISSION</span>
          <span>SHADOW TRANSITION CURVE: EXPONENTIAL SMOOTHING</span>
        </footer>
      </div>
    </div>
  );
};
