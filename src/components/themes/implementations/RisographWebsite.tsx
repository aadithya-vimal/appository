"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, Printer, RefreshCw, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RisographWebsiteProps {
  isStandalone?: boolean;
}

export const RisographWebsite: React.FC<RisographWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [shiftX, setShiftX] = useState(3);
  const [shiftY, setShiftY] = useState(2);

  return (
    <div className="relative min-h-screen w-full bg-[#FAF5EB] text-[#222222] font-sans selection:bg-[#FF3366] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="risograph" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Soy-Ink Halftone Dot Screen Emulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#FF3366_18%,transparent_18%)] bg-[size:12px_12px] opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-white/80 border-4 border-[#222] shadow-[8px_8px_0px_#FF3366] space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0033FF] block">
            DUAL DRUM SOY-INK · RISO GR3770 · 400 DPI
          </span>
          <div className="relative">
            {/* Misregistered Cyan Layer */}
            <h1
              style={{ transform: `translate(${shiftX}px, ${shiftY}px)` }}
              className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#0033FF] mix-blend-multiply opacity-90 transition-transform"
            >
              Risograph Duotone
            </h1>
            {/* Misregistered Fluorescent Pink Layer */}
            <h1
              style={{ transform: `translate(${-shiftX}px, ${-shiftY}px)` }}
              className="absolute inset-0 text-4xl sm:text-7xl font-black uppercase tracking-tight text-[#FF3366] mix-blend-multiply opacity-90 transition-transform"
            >
              Risograph Duotone
            </h1>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[#444] max-w-xl leading-relaxed">
            Mechanical soy-oil ink drums, optical master thermal screens, porous unbleached paper tooth, and deliberate registration imperfections.
          </p>
        </header>

        {/* Interactive Registration Shift Dial */}
        <div className="p-6 rounded-2xl bg-white border-2 border-black flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase text-[#0033FF] block">Mechanical Drum Registration</span>
            <div className="text-xs text-neutral-600">Simulate physical paper feed misregistration between ink passes.</div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => { setShiftX(prev => (prev >= 6 ? 0 : prev + 2)); setShiftY(prev => (prev >= 6 ? 0 : prev + 1)); }}
              className="px-4 py-2 bg-[#FF3366] text-white font-bold text-xs uppercase rounded hover:bg-black transition-colors"
            >
              SHIFT DRUM ALIGNMENT ⟳
            </button>
          </div>
        </div>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-xl bg-white border-2 border-black space-y-1">
            <span className="text-[10px] text-[#FF3366] font-bold uppercase">DRUM I</span>
            <h3 className="font-black text-lg text-[#222]">Fluorescent Pink</h3>
            <p className="text-xs text-[#555]">Semi-translucent rice bran oil ink glowing under UV blacklight.</p>
          </div>
          <div className="p-6 rounded-xl bg-white border-2 border-black space-y-1">
            <span className="text-[10px] text-[#0033FF] font-bold uppercase">DRUM II</span>
            <h3 className="font-black text-lg text-[#222]">Federal Blue</h3>
            <p className="text-xs text-[#555]">Deep cobalt blue overlapping pink to produce luminous deep purple.</p>
          </div>
          <div className="p-6 rounded-xl bg-white border-2 border-black space-y-1">
            <span className="text-[10px] text-neutral-500 font-bold uppercase">SUBSTRATE</span>
            <h3 className="font-black text-lg text-[#222]">Munken Lynx 150g</h3>
            <p className="text-xs text-[#555]">Uncoated tactile bulk paper absorbing ink quickly without smearing.</p>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="risograph" />
    </div>
  );
};
