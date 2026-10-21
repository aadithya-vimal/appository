"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Circle, Square, Triangle } from "lucide-react";

interface BauhausModernWebsiteProps {
  isStandalone?: boolean;
}

export const BauhausModernWebsite: React.FC<BauhausModernWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EAE6DF] text-[#111111] font-sans selection:bg-[#E53935] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E53935] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-all shadow-[3px_3px_0px_#111]"
        >
          ← APPOSITORY // BAUHAUS-DESSAU
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 bg-white border-4 border-[#111111] shadow-[10px_10px_0px_#111111] space-y-4">
          <div className="flex gap-2 mb-2">
            <div className="w-5 h-5 rounded-full bg-[#E53935]" />
            <div className="w-5 h-5 bg-[#1E88E5]" />
            <div className="w-5 h-5 bg-[#FDD835]" />
          </div>
          <span className="text-xs font-mono font-black uppercase tracking-[0.3em] text-[#111111] block">
            STAATLICHES BAUHAUS DESSAU 1925 · WALTER GROPIUS
          </span>
          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tighter text-[#111111]">
            KUNST UND TECHNIK
          </h1>
          <p className="text-xs sm:text-sm font-bold text-[#333] max-w-xl leading-relaxed">
            A new unity between artistic craftsmanship and industrial mass production. Primary geometric solids, unadorned tubular steel, and asymmetrical functional typography.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#E53935] text-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase">Der Kreis (Rot)</h3>
            <p className="text-xs font-medium leading-relaxed text-red-100">Pure circular geometry representing perpetual dynamic motion and warmth.</p>
          </div>
          <div className="p-6 bg-[#1E88E5] text-white border-3 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase">Das Quadrat (Blau)</h3>
            <p className="text-xs font-medium leading-relaxed text-blue-100">Orthogonal stability, institutional weight, and architectural discipline.</p>
          </div>
          <div className="p-6 bg-[#FDD835] text-black border-3 border-black shadow-[6px_6px_0px_#000] space-y-2">
            <h3 className="font-black text-xl uppercase">Das Dreieck (Gelb)</h3>
            <p className="text-xs font-bold leading-relaxed text-neutral-900">Acute diagonal tension, piercing directional thrust, and luminous energy.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
