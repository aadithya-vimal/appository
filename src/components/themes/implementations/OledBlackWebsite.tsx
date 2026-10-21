"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BatteryCharging, Zap, Eye, Sliders } from "lucide-react";

export const OledBlackWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FFFFFF] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#00F0FF] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(0,240,255,0.6)]"
        >
          ← APPOSITORY // PIXEL-OFF-OLED
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-neutral-800 rounded-3xl bg-[#000000] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#00F0FF] uppercase tracking-[0.3em] font-bold border-b border-neutral-800 pb-3">
            <span>ORGANIC LIGHT EMITTING DIODE // SELF-LUMINESCENT SUB-PIXEL ARRAY</span>
            <span className="text-emerald-400">BLACK STATE: 0.0000 NITS (OFF)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Pixel-Off Black &amp;<br /><span className="text-[#00F0FF]">Emissive Glow</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-light">
            Every black pixel is an unpowered sub-pixel drawing exactly zero current. Infinite contrast ratio (∞:1), zero backlight bleed halo, and 42% display battery savings.
          </p>
        </header>

        {/* OLED Panel Performance Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "0.000 NITS", label: "Black Level", sub: "True Absolute Off" },
            { metric: "∞ : 1", label: "Contrast Ratio", sub: "Infinite Dynamic Range" },
            { metric: "0.1 MS", label: "Pixel Response", sub: "Instantaneous Refresh" },
            { metric: "+42% LIFE", label: "Battery Saver", sub: "Power Consumption: 0W" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#000000] border border-neutral-800 space-y-1">
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-500">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Sub-Pixel Structure Matrix */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Diamond PenTile Matrix",
              desc: "Green sub-pixels alternating with larger red and blue diodes to maximize organic emitter lifespan and sharpness.",
            },
            {
              title: "Burn-In Pixel Shift Algorithm",
              desc: "Subtle 1-pixel micro-translations across static UI headers every 10 minutes preventing permanent phosphor degradation.",
            },
            {
              title: "HDR Peak Brightness (1600 Nits)",
              desc: "Small specular highlights shining with dazzling intensity against the absolute inky darkness of surrounding turned-off pixels.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#000000] border border-neutral-800 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>SUPER AMOLED / QD-OLED PANEL SPECIFICATION</span>
          <span>DCI-P3 100% WIDE COLOR GAMUT CERTIFIED</span>
        </footer>
      </div>
    </div>
  );
};
