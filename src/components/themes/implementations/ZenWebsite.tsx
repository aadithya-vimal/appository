"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Droplet, Sun, Wind, Compass } from "lucide-react";

interface ZenWebsiteProps {
  isStandalone?: boolean;
}

export const ZenWebsite: React.FC<ZenWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EDE8DF] text-[#332E27] font-serif selection:bg-[#8F8778] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#332E27] text-[#EDE8DF] text-xs font-sans uppercase tracking-widest hover:bg-black transition-all shadow-md"
        >
          ← APPOSITORY // KARESANSUI
        </a>
      )}

      {/* Raked Gravel Ripple Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_30%,#D5CFC3_31%,transparent_32%)] bg-[size:60px_60px] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-b border-[#D5CFC3] pb-8 space-y-4 text-center">
          <span className="text-xs font-sans tracking-[0.4em] uppercase text-[#7D7566] block">
            RYOAN-JI KYOTO · KARESANSUI DRY LANDSCAPE
          </span>
          <h1 className="text-4xl sm:text-6xl font-light text-[#221E19]">
            The Stillness of Stone
          </h1>
          <p className="text-xs sm:text-sm font-sans text-[#635B4E] max-w-md mx-auto leading-relaxed">
            Fifteen moss-cradled stones placed upon raked white gravel so that from any vantage point, at least one remains hidden from view.
          </p>
        </header>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 bg-[#FAF7F2]/80 border border-[#D5CFC3] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#8A8170]">CONCEPT I</span>
            <h3 className="font-serif text-lg text-[#221E19]">Ma (Negative Space)</h3>
            <p className="text-xs font-sans text-[#635B4E] leading-relaxed">The pregnant pause between sounds; the empty courtyard holding sky.</p>
          </div>
          <div className="p-6 bg-[#FAF7F2]/80 border border-[#D5CFC3] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#8A8170]">CONCEPT II</span>
            <h3 className="font-serif text-lg text-[#221E19]">Wabi (Quiet Simplicity)</h3>
            <p className="text-xs font-sans text-[#635B4E] leading-relaxed">Beauty found in rustic unadorned truth and modest organic presence.</p>
          </div>
          <div className="p-6 bg-[#FAF7F2]/80 border border-[#D5CFC3] space-y-2">
            <span className="text-[10px] font-sans uppercase tracking-widest text-[#8A8170]">CONCEPT III</span>
            <h3 className="font-serif text-lg text-[#221E19]">Sabi (Patina of Time)</h3>
            <p className="text-xs font-sans text-[#635B4E] leading-relaxed">The weathered tranquility of granite kissed by seasonal frost and moss.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
