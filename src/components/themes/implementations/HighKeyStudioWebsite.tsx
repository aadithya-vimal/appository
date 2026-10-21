"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Sun, Sparkles, Sliders } from "lucide-react";

export const HighKeyStudioWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#0A0A0A] font-sans selection:bg-black selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-black text-white text-[10px] uppercase tracking-[0.25em] font-black hover:bg-neutral-800 transition-all shadow-sm"
        >
          ← APPOSITORY // AVEDON-CYCLORAMA
        </a>
      )}

      {/* High-Key studio cyclorama exposure */}
      <div className="max-w-4xl mx-auto space-y-20">
        <header className="border-b-2 border-black pb-12 space-y-6 pt-10">
          <div className="flex justify-between items-center text-xs font-mono uppercase tracking-[0.3em] font-bold">
            <span>RICHARD AVEDON STUDIO // SEAMLESS WHITE INFINITY CYCLORAMA</span>
            <span className="text-neutral-500">EXPOSURE: +2.5 EV OVER AMBIENT</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-black leading-none">
            Infinity Cyc &amp;<br /><span className="text-neutral-400">Pure White Key</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-medium">
            Overpowering the background with two 4,000-joule strobe heads to blow out the paper sweep into pure 255 RGB white, casting stark high-contrast rim highlights along the subject's silhouette.
          </p>
        </header>

        {/* Studio Strobe Telemetry */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              light: "BACKGROUND WASH",
              val: "f/16 at ISO 100",
              desc: "Two strip boxes cross-firing at 45-degree angles to completely eliminate all ground contact shadows behind the model's feet.",
            },
            {
              light: "KEY BEAUTY DISH",
              val: "f/11 Central Axis",
              desc: "Silver 27-inch beauty dish positioned directly above camera with a diffusion sock for razor cheekbone definition.",
            },
            {
              light: "WHITE FOAMCORE FILL",
              val: "f/8 Shadow Bounce",
              desc: "V-flat polystyrene bounce walls returning soft ambient light into under-chin shadows for luminous skin clarity.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#FAFAFA] border border-neutral-300 space-y-2 hover:border-black transition-colors"
            >
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block font-bold">
                {item.val}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.light}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-300 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>HASSELBLAD H6D-100C // LEAF SHUTTER FLASH SYNC AT 1/2000 SEC</span>
          <span>THE SUBJECT STANDS ISOLATED IN THE PURITY OF SPACE</span>
        </footer>
      </div>
    </div>
  );
};
