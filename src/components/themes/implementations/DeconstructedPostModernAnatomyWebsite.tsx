"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Split, 
  Layers, 
  Scissors, 
  Boxes, 
  RotateCcw, 
  Compass, 
  Sparkles, 
  ArrowUpRight, 
  Cpu, 
  Maximize2, 
  GitBranch, 
  Move,
  CornerDownRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ExplodedFragment {
  id: string;
  title: string;
  discourse: string;
  offsetDeg: number;
  shiftX: number;
  shiftY: number;
  textBlock: string;
  tag: string;
}

interface DeconstructedProps {
  isStandalone?: boolean;
}

export const DeconstructedPostModernAnatomyWebsite: React.FC<DeconstructedProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [explosionDistance, setExplosionDistance] = useState<number>(35);
  const [activePhilosophy, setActivePhilosophy] = useState<"derrida" | "eisenman" | "tschumi">("derrida");
  const [selectedFragment, setSelectedFragment] = useState<string>("FRAG-01");

  const fragments: ExplodedFragment[] = [
    {
      id: "FRAG-01",
      title: "DISPLACED TYPOGRAPHIC LOGOS",
      discourse: "Différance // The Non-Center",
      offsetDeg: -3.5,
      shiftX: -20,
      shiftY: -10,
      textBlock: "Meaning is perpetually deferred through infinite semantic trace. The typography rejects the stable baseline.",
      tag: "SYNTAX DEVIATION"
    },
    {
      id: "FRAG-02",
      title: "NON-ORTHOGONAL CARTESIAN ENVELOPE",
      discourse: "Chora L Works & Eisenman Axonometry",
      offsetDeg: 4.8,
      shiftX: 25,
      shiftY: -15,
      textBlock: "Rejecting the right angle as a dogma of modernist tyranny. Skewed planes collide to reveal negative spatial voids.",
      tag: "GEOMETRIC RUPTURE"
    },
    {
      id: "FRAG-03",
      title: "SUBVERTED HIERARCHY & SCAFFOLDING",
      discourse: "Folies of Parc de la Villette",
      offsetDeg: -2.0,
      shiftX: -10,
      shiftY: 20,
      textBlock: "The structural skeleton is no longer concealed beneath surface ornamentation. The scaffold IS the narrative.",
      tag: "STRUCTURAL ANARCHY"
    },
    {
      id: "FRAG-04",
      title: "SEMIOTIC DE-ALIGNMENT AXIS",
      discourse: "Intertextual Fracture",
      offsetDeg: 6.2,
      shiftX: 15,
      shiftY: 25,
      textBlock: "Subverting functionalism through intentional dissonance. Content overflows containers; margins invade text.",
      tag: "POST-STRUCTURAL"
    }
  ];

  return (
    <div className={`min-h-screen bg-[#f3efe6] text-[#1c1a17] font-serif selection:bg-rose-500 selection:text-white relative overflow-x-clip ${isStandalone ? "" : "p-2"}`}>
      <ThemeNavbar slug="deconstructed" isStandalone={isStandalone} />
      <div id="hero">
      <header className="border-b-2 border-black bg-[#f3efe6]/90 backdrop-blur px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-baseline gap-2">
            <h1 className="text-xl md:text-2xl font-black font-sans tracking-tighter uppercase inline-block transform -rotate-1">
              DECONSTRUCT<span className="text-rose-600 font-serif italic text-2xl">[ED]</span>
            </h1>
            <span className="text-[11px] font-mono px-2 py-0.5 border border-black bg-white uppercase ml-2">
              ANATOMY OF DISASSEMBLY
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-rose-600 font-bold uppercase">NON-ORTHOGONAL DISCOURSE</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="border-b-2 border-black pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-2xl font-black font-sans uppercase tracking-tight">
              THE EXPLODED DISSECTION CHAMBER
            </h2>
            <p className="font-mono text-xs text-neutral-600 mt-1">
              ADJUST THE DISPERSION VECTOR TO EXPAND OR CONDENSE FRAGMENT PLANES
            </p>
          </div>

          <div className="bg-white border-2 border-black p-2.5 shadow-[4px_4px_0px_#000] flex items-center gap-3 font-mono text-xs">
            <span className="font-bold uppercase">Explosion Delta:</span>
            <input 
              type="range"
              min="0"
              max="60"
              value={explosionDistance}
              onChange={(e) => setExplosionDistance(parseInt(e.target.value))}
              className="accent-rose-600 bg-neutral-200"
            />
            <span className="font-bold text-rose-600 w-10">{explosionDistance}px</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
          {fragments.map((frag) => {
            const isSelected = selectedFragment === frag.id;
            const dynamicShiftX = (frag.shiftX * explosionDistance) / 25;
            const dynamicShiftY = (frag.shiftY * explosionDistance) / 25;

            return (
              <div
                key={frag.id}
                onClick={() => setSelectedFragment(frag.id)}
                style={{
                  transform: `translate(${dynamicShiftX}px, ${dynamicShiftY}px) rotate(${frag.offsetDeg}deg)`,
                  transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"
                }}
                className={`cursor-pointer p-5 bg-white border-2 transition-all relative ${
                  isSelected 
                    ? "border-rose-600 shadow-[6px_6px_0px_#e11d48]" 
                    : "border-black shadow-[4px_4px_0px_#000] hover:shadow-[8px_8px_0px_#000]"
                }`}
              >
                <div className="font-mono text-xs text-rose-600 font-bold mb-1">
                  {frag.id} // {frag.discourse}
                </div>
                <h3 className="font-sans font-black text-lg uppercase mb-2 leading-tight">
                  {frag.title}
                </h3>
                <p className="font-serif text-sm text-[#38342f] leading-relaxed">
                  {frag.textBlock}
                </p>
              </div>
            );
          })}
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="deconstructed" />
    </div>
  );
};

export default DeconstructedPostModernAnatomyWebsite;
