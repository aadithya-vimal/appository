"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Phone, Music, Heart } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const TwoThousandsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFF0F5] text-[#2D1A29] font-sans selection:bg-[#FF69B4] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="2000s" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      {/* Rhinestone sparkle glow */}
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="border-4 border-[#FF69B4] rounded-3xl bg-white p-8 sm:p-12 space-y-4 shadow-[8px_8px_0px_#FFB6C1] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-mono text-[#FF1493] uppercase tracking-[0.3em] font-black border-b-2 border-pink-200 pb-3">
            <span>MCBLING ERA // MOTOROLA RAZR V3 METALLIC</span>
            <span>SUMMER 2004</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight bg-gradient-to-r from-[#FF1493] via-[#FF69B4] to-[#87CEEB] bg-clip-text text-transparent drop-shadow-sm">
            That's Hot!
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-medium">
            Hot pink velour tracksuits, bedazzled flip phones, translucent iPod mini click wheels, trucker hats, metallic lip gloss, and MP3 polyphonic ringtones.
          </p>
        </header>

        {/* 2000s McBling Artifacts */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Motorola RAZR V3",
              sub: "Aviation Grade Aluminum",
              desc: "Ultra-thin flip phone with laser-etched backlit keypad, VGA camera, and iconic metallic hinge snap.",
            },
            {
              title: "iPod Mini Click Wheel",
              sub: "Anodized Aluminum Colors",
              desc: "4GB Microdrive holding 1,000 songs in your pocket, navigated via the capacitive touch scroll wheel.",
            },
            {
              title: "Polyphonic Ringtones",
              sub: "16-Note MIDI Synthesizer",
              desc: "Downloading pop song melodies via WAP carrier browsers for $2.99 per text message code.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border-2 border-pink-200 space-y-2 shadow-sm hover:border-[#FF69B4] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#FF1493] font-bold uppercase block">
                {item.sub}
              </span>
              <h3 className="text-xl font-black text-[#2D1A29]">{item.title}</h3>
              <p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="2000s" footerNote={"PEAK Y2K / MCBLING CULTURAL NOSTALGIA 1,000 SONGS IN YOUR POCKET"} />
    </div>
  );
};
