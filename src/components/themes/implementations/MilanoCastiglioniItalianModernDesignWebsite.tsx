"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Lamp, 
  Sparkles, 
  Layers, 
  Palette, 
  Compass, 
  RotateCw, 
  Zap, 
  CheckCircle2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ItalianModernProps {
  isStandalone?: boolean;
}

export const MilanoCastiglioniItalianModernDesignWebsite: React.FC<ItalianModernProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedIcon, setSelectedIcon] = useState<"arco" | "parentesi" | "snoopy">("arco");

  return (
    <div className={`relative min-h-screen bg-[#faf9f6] text-[#1e1c1a] font-sans selection:bg-[#e63946] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="italian-modern" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Milanese Header */}
      <header className="border-b-2 border-[#1e1c1a] bg-[#faf9f6] px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#e63946] text-white flex items-center justify-center font-black">
              <Lamp className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-black">
                MILANO // ITALIAN MODERN INDUSTRIAL DESIGN
              </h1>
              <p className="text-xs text-[#e63946] font-mono font-bold">
                ACHILLE CASTIGLIONI &bull; TRIENNALE DI MILANO (1962)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-[#1e1c1a] text-white font-bold uppercase rounded">
              COMPASSO D’ORO WINNER
            </span>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black leading-tight">
              SCULPTURAL WIT, <br />
              <span className="text-[#e63946]">CARRARA MARBLE &amp; RADICAL FUNCTION.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4a4540] font-serif leading-relaxed">
              Italian modern design rejects cold utilitarian asceticism in favor of ready-made humor, bold structural gestures, and sensuous material pairings. A 65-kilo block of solid Carrara marble acts as both aesthetic anchor and movable counterweight.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-2 border-[#1e1c1a] font-mono text-xs">
              <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#e63946]">
                <span className="text-[#e63946] font-bold block mb-1">READY-MADE WIT</span>
                <p className="text-neutral-700 font-sans">Using tractor seats and car headlights to invent timeless domestic lighting.</p>
              </div>
              <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#1e1c1a]">
                <span className="text-black font-bold block mb-1">CARRARA ANCHOR</span>
                <p className="text-neutral-700 font-sans">Beveled corners prevent chipping while the central hole allows easy broomstick carrying.</p>
              </div>
              <div className="bg-white p-4 border-2 border-black shadow-[4px_4px_0px_#457b9d]">
                <span className="text-[#457b9d] font-bold block mb-1">RADICAL POLARITY</span>
                <p className="text-neutral-700 font-sans">Pure geometric tension between curved spun aluminum and industrial steel cables.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-2 border-black p-6 space-y-4 shadow-[6px_6px_0px_#1e1c1a]">
            <h3 className="font-mono text-xs font-bold uppercase border-b border-neutral-300 pb-2">
              CASTIGLIONI ICONIC PIECES
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["arco", "parentesi", "snoopy"] as const).map((piece) => (
                <button
                  key={piece}
                  onClick={() => setSelectedIcon(piece)}
                  className={`w-full text-left p-3 rounded border transition-all ${
                    selectedIcon === piece
                      ? "border-black bg-[#faf9f6] font-bold text-black shadow-md"
                      : "border-neutral-300 text-neutral-600 hover:border-black"
                  }`}
                >
                  <span className="uppercase block font-bold text-[#e63946]">
                    {piece === "arco" ? "Arco Floor Lamp (1962)" : piece === "parentesi" ? "Parentesi Tension Lamp (1971)" : "Snoopy Table Lamp (1967)"}
                  </span>
                  <span className="text-[11px] font-sans text-neutral-600">
                    {piece === "arco" ? "Overhead light without ceiling wiring via 2m arch" : piece === "parentesi" ? "Sliding nickel tube held by friction on floor-to-ceiling cable" : "Enamelled black metal disc atop beveled white marble"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="italian-modern" />
    </div>
  );
};

export default MilanoCastiglioniItalianModernDesignWebsite;
