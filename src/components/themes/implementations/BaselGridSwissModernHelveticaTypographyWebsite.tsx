"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Grid, 
  Layers, 
  Sparkles, 
  Scissors, 
  Compass, 
  Sliders, 
  Maximize2, 
  Check, 
  RotateCw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SwissModernProps {
  isStandalone?: boolean;
}

export const BaselGridSwissModernHelveticaTypographyWebsite: React.FC<SwissModernProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeColumns, setActiveColumns] = useState<3 | 4 | 6>(4);
  const [showGridGuides, setShowGridGuides] = useState<boolean>(true);

  return (
    <div className={`relative min-h-screen bg-[#ffffff] text-[#111111] font-sans selection:bg-[#e63946] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="swiss-modern" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className="border-b-2 border-black bg-white px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#e63946] font-bold block mb-1">
              [SWISS TYPOGRAPHIC REVOLUTION &bull; BASEL / ZÜRICH]
            </span>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
              NEUE GRAPHIK // SWISS MODERN GRID SYSTEM
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <button
              onClick={() => setShowGridGuides(!showGridGuides)}
              className={`px-3 py-1 border border-black uppercase font-bold transition-colors ${
                showGridGuides ? "bg-black text-white" : "bg-white text-black"
              }`}
            >
              {showGridGuides ? "Grid Guides: ON" : "Grid Guides: OFF"}
            </button>
            <div className="flex gap-1">
              {([3, 4, 6] as const).map((cols) => (
                <button
                  key={cols}
                  onClick={() => setActiveColumns(cols)}
                  className={`px-2.5 py-1 border border-black font-bold uppercase transition-colors ${
                    activeColumns === cols ? "bg-[#e63946] text-white border-[#e63946]" : "bg-white text-black"
                  }`}
                >
                  {cols} Col
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Viewport */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-12">
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 bg-black text-white font-mono text-xs font-bold uppercase">
            JOSEF MÜLLER-BROCKMANN &bull; GRID SYSTEMS (1961)
          </div>

          <h2 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase leading-[0.95] tracking-tight max-w-4xl">
            OBJECTIVE CLARITY THROUGH MATHEMATICAL PROPORTIONS.
          </h2>

          <p className="text-base sm:text-xl text-neutral-700 max-w-2xl leading-relaxed">
            The grid is an instrument of intellectual discipline. By rejecting arbitrary subjective decoration, typography achieves universal communicative precision and timeless functional power.
          </p>
        </div>

        {/* Dynamic Column Grid Showcase */}
        <div 
          className={`grid gap-6 py-6 border-y-2 border-black ${
            activeColumns === 3 ? "grid-cols-1 md:grid-cols-3" : activeColumns === 4 ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-6"
          } ${showGridGuides ? "bg-[#fafafa]" : "bg-white"}`}
        >
          {Array.from({ length: activeColumns }).map((_, idx) => (
            <div 
              key={idx} 
              className={`p-4 space-y-2 text-xs ${showGridGuides ? "border border-dashed border-[#e63946]" : ""}`}
            >
              <span className="font-mono text-[10px] text-[#e63946] font-bold block">
                COLUMN {String(idx + 1).padStart(2, "0")}
              </span>
              <h4 className="font-black text-sm uppercase">Modularity</h4>
              <p className="text-neutral-600 leading-relaxed font-mono text-[11px]">
                Rigid horizontal baseline grids align text blocks across all columns synchronously without vertical deviation.
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4 font-mono text-xs">
          <div>
            <span className="text-neutral-500 uppercase block mb-1">TYPEFACE LINEAGE</span>
            <span className="font-bold text-base block text-black">HELVETICA (1957)</span>
            <p className="text-neutral-600 mt-1">Designed by Max Miedinger and Eduard Hoffmann at Haas Type Foundry.</p>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block mb-1">RAG-RIGHT DISCIPLINE</span>
            <span className="font-bold text-base block text-black">FLUSH-LEFT RHYTHM</span>
            <p className="text-neutral-600 mt-1">Preserving natural letter-spacing and optical word flow without justification distortion.</p>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block mb-1">ASYMMETRIC BALANCE</span>
            <span className="font-bold text-base block text-[#e63946]">DYNAMIC TENSION</span>
            <p className="text-neutral-600 mt-1">Balancing large bold headlines against generous open white space.</p>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="swiss-modern" />
    </div>
  );
};

export default BaselGridSwissModernHelveticaTypographyWebsite;
