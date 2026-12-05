"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Maximize2, 
  Sparkles, 
  Power, 
  ArrowRight, 
  ShieldCheck 
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface OverscaledProps {
  isStandalone?: boolean;
}

export const MonumentalGiganticOverscaledDisplayWebsite: React.FC<OverscaledProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [megapower, setMegapower] = useState(true);

  return (
    <div className={`relative min-h-screen bg-black text-white font-sans antialiased selection:bg-white selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="overscaled" isStandalone={isStandalone} />
      <div id="hero">
      {/* Overscaled Masthead */}
      <header className="border-b-4 border-white p-6 sm:p-10 flex flex-wrap gap-2 justify-between items-center">
        <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tighter">
          GIGANTIC.
        </h1>
        <span className="text-xs sm:text-base font-mono uppercase bg-white text-black px-4 py-2 font-black">
          SCALE: 100X
        </span>
      </header>

      {/* Main Monumental Stage */}
      <main className="p-6 sm:p-16 space-y-16">
        {/* Colossal 20vw Typography Banner */}
        <section className="space-y-6">
          <div className="text-[14vw] font-black uppercase tracking-tighter leading-none text-neutral-100">
            MASSIVE
          </div>
          <div className="text-[10vw] font-black uppercase tracking-tighter leading-none text-neutral-600">
            MONUMENT
          </div>
        </section>

        {/* Giant Interactive Switch Card */}
        <section className="p-8 sm:p-16 border-4 border-white bg-neutral-950 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8 shadow-2xl">
          <div className="space-y-3">
            <span className="text-xs font-mono text-neutral-400 uppercase">GIGANTIC MASTER POWER TOGGLE</span>
            <div className="text-3xl sm:text-5xl font-black uppercase">
              {megapower ? "GRID FULLY ENERGIZED" : "SYSTEM POWER OFFLINE"}
            </div>
          </div>

          <button
            onClick={() => setMegapower(!megapower)}
            className={`px-10 py-6 text-xl sm:text-2xl font-black uppercase tracking-wider transition-all border-4 ${
              megapower ? "bg-white text-black border-white shadow-[8px_8px_0px_#888]" : "bg-black text-white border-neutral-700"
            }`}
          >
            {megapower ? "POWER ON" : "POWER OFF"}
          </button>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="overscaled" footerNote={"© 2026 GIGANTIC SCALE RESEARCH // ARCHITECTURAL HIGH-IMPACT PROJECTIONS"} />
    </div>
  );
};
