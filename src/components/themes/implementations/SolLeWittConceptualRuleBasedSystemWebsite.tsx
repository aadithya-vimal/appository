"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Grid, 
  Layers, 
  Sparkles, 
  Scissors, 
  Sliders, 
  RefreshCw, 
  Shuffle, 
  Compass, 
  Check, 
  Move
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ConceptualRule {
  id: string;
  name: string;
  year: string;
  instruction: string;
  variables: string[];
  gridDimensions: string;
}

interface ConceptualProps {
  isStandalone?: boolean;
}

export const SolLeWittConceptualRuleBasedSystemWebsite: React.FC<ConceptualProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeRuleId, setActiveRuleId] = useState<string>("RULE-01");
  const [gridDensity, setGridDensity] = useState<number>(6); // 6x6 grid

  const rules: ConceptualRule[] = [
    {
      id: "RULE-01",
      name: "WALL DRAWING #118",
      year: "1971",
      instruction: "On a wall surface divided into equal square quadrants, draw fifty random straight lines connecting pairs of points. All lines must be drawn with a 2H hard graphite pencil.",
      variables: ["Fifty straight lines", "Random coordinate pairs", "2H graphite on white ground"],
      gridDimensions: "4 Quadrants // 50 Vectors"
    },
    {
      id: "RULE-02",
      name: "WALL DRAWING #413",
      year: "1984",
      instruction: "A four-part drawing with a 36-inch grid. Each part contains vertical, horizontal, right-slanting, and left-slanting bands of color in primary blue, red, yellow, and black.",
      variables: ["Vertical bands (Red)", "Horizontal bands (Blue)", "Diagonal 45° (Yellow)", "Diagonal 135° (Black)"],
      gridDimensions: "36-inch Cartesian Grid"
    },
    {
      id: "RULE-03",
      name: "VARIATIONS OF INCOMPLETE OPEN CUBES",
      year: "1974",
      instruction: "Systematic enumeration of all 122 variations of a three-dimensional cube structure having between 3 and 11 edges connected in space.",
      variables: ["12 possible edges", "122 non-isomorphic subsets", "White painted wood on black base"],
      gridDimensions: "Isometric Cube Projections"
    }
  ];

  const currentRule = rules.find((r) => r.id === activeRuleId) || rules[0];

  return (
    <div className={`relative min-h-screen bg-[#faf8f5] text-[#111111] font-mono selection:bg-black selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="conceptual" isStandalone={isStandalone} />
      <div id="hero">
      {/* Conceptual Header */}
      <header className="border-b-2 border-black bg-[#faf8f5] px-6 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] text-neutral-500 uppercase tracking-widest block mb-0.5">
              CONCEPTUAL ART &bull; SYSTEM OF INSTRUCTIONS
            </span>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-black font-sans">
              SOL LEWITT // THE IDEA AS MACHINE
            </h1>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 border border-black bg-white font-bold uppercase">
              PARAGRAPHS ON CONCEPTUAL ART (1967)
            </span>
          </div>
        </div>
      </header>

      {/* Main Instruction & Execution Workspace */}
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: The Rule Instruction Text */}
          <div className="lg:col-span-7 bg-white border-2 border-black p-6 space-y-4 shadow-[6px_6px_0px_#000]">
            <div className="flex justify-between items-center text-xs text-neutral-500 border-b border-black pb-2">
              <span className="font-bold text-black">{currentRule.id} // {currentRule.year}</span>
              <span>{currentRule.gridDimensions}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black font-sans uppercase text-black">
              {currentRule.name}
            </h2>

            <div className="p-4 bg-[#f3f0e8] border border-black text-sm leading-relaxed text-black italic">
              &ldquo;{currentRule.instruction}&rdquo;
            </div>

            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold uppercase block text-neutral-700">FORMAL VARIABLES:</span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {currentRule.variables.map((v, i) => (
                  <li key={i} className="p-2 bg-white border border-neutral-300">
                    &bull; {v}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Grid Permutation Canvas Simulation */}
          <div className="lg:col-span-5 bg-white border-2 border-black p-6 space-y-4 shadow-[6px_6px_0px_#000]">
            <div className="flex justify-between items-center text-xs border-b border-black pb-2 font-bold">
              <span>SYSTEMATIC GRID EXECUTION</span>
              <span>{gridDensity}&times;{gridDensity} MATRIX</span>
            </div>

            {/* Generated Grid */}
            <div 
              className="aspect-square w-full border-2 border-black bg-[#faf8f5] p-2 grid gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${gridDensity}, minmax(0, 1fr))`
              }}
            >
              {Array.from({ length: gridDensity * gridDensity }).map((_, idx) => (
                <div 
                  key={idx}
                  className={`border border-neutral-400 flex items-center justify-center text-[9px] transition-colors ${
                    (idx + Math.floor(idx / gridDensity)) % 2 === 0
                      ? "bg-black text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {idx + 1}
                </div>
              ))}
            </div>

            {/* Density slider */}
            <div className="pt-2 flex items-center justify-between text-xs">
              <span className="text-neutral-600">Matrix Density:</span>
              <div className="flex gap-1">
                {[4, 6, 8].map((d) => (
                  <button
                    key={d}
                    onClick={() => setGridDensity(d)}
                    className={`px-2 py-0.5 border border-black text-xs font-bold ${
                      gridDensity === d ? "bg-black text-white" : "bg-white text-black"
                    }`}
                  >
                    {d}&times;{d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Rule Selector Tabs */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase text-neutral-500 tracking-wider">
            CANONICAL CONCEPTUAL ART INSTRUCTION SETS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {rules.map((rule) => (
              <button
                key={rule.id}
                onClick={() => setActiveRuleId(rule.id)}
                className={`text-left p-4 border-2 transition-all ${
                  rule.id === activeRuleId
                    ? "border-black bg-black text-white shadow-[4px_4px_0px_#888]"
                    : "border-black bg-white text-black hover:bg-neutral-100"
                }`}
              >
                <span className="text-[10px] uppercase font-bold block">{rule.id} &bull; {rule.year}</span>
                <h4 className="text-sm font-black font-sans uppercase mb-1">{rule.name}</h4>
                <p className="text-xs truncate opacity-80">{rule.instruction}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="conceptual" />
    </div>
  );
};

export default SolLeWittConceptualRuleBasedSystemWebsite;
