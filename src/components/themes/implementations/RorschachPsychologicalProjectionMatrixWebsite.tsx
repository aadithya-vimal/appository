"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Activity, 
  Brain, 
  Layers, 
  Eye, 
  Sliders, 
  RefreshCw, 
  CheckCircle2, 
  Compass, 
  ShieldCheck, 
  Sparkles,
  BookOpen
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface InkblotPlate {
  id: string;
  plateNumber: string;
  dominantForm: string;
  archetype: string;
  popularInterpretations: string[];
  diagnosticMeaning: string;
}

interface PsychologicalProps {
  isStandalone?: boolean;
}

export const RorschachPsychologicalProjectionMatrixWebsite: React.FC<PsychologicalProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedPlateId, setSelectedPlateId] = useState<string>("PLATE-I");
  const [symmDensity, setSymmDensity] = useState<number>(60);
  const [userInterpretation, setUserInterpretation] = useState<string>("");

  const plates: InkblotPlate[] = [
    {
      id: "PLATE-I",
      plateNumber: "PLATE I // BLACK & GREY",
      dominantForm: "Bilateral Winged Silhouette",
      archetype: "The Shadow // Confrontation with the Self",
      popularInterpretations: ["A bat in flight", "A butterfly", "A winged demon", "Two dancing figures"],
      diagnosticMeaning: "Assesses how an individual navigates new, ambiguous situations under initial stress."
    },
    {
      id: "PLATE-II",
      plateNumber: "PLATE II // RED & BLACK",
      dominantForm: "Dual Bear / Clown Collisions with Crimson Splash",
      archetype: "The Anima / Passion & Conflict",
      popularInterpretations: ["Two bears high-fiving", "Clowns in a mirror", "A bloody chalice", "Volcanic eruption"],
      diagnosticMeaning: "Probes emotional reactivity, aggression management, and intimate relationship dynamics."
    },
    {
      id: "PLATE-IV",
      plateNumber: "PLATE IV // THE FATHER CARD",
      dominantForm: "Towering Heavy Shadow Beast",
      archetype: "The Superego // Authority & Power",
      popularInterpretations: ["A gorilla on a motorcycle", "A towering giant", "An ancient oak tree", "A dragon skin"],
      diagnosticMeaning: "Evaluates attitudes toward patriarchal authority, paternal figures, and perceived intimidation."
    }
  ];

  const currentPlate = plates.find((p) => p.id === selectedPlateId) || plates[0];

  return (
    <div className={`relative min-h-screen bg-[#f7f5ee] text-[#1c1a17] font-serif selection:bg-neutral-900 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="psychological" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Clinical Header */}
      <header className="border-b-2 border-[#1c1a17] bg-[#f7f5ee] px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-mono font-bold text-xs">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-tight text-black font-sans">
                RORSCHACH // PSYCHODIAGNOSTIC PROJECTION
              </h1>
              <p className="text-xs text-neutral-600 font-mono">
                HERMANN RORSCHACH PROTOCOL (1921) &bull; PROJECTIVE DIAGNOSIS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 border border-black bg-white uppercase font-bold">
              STANDARDIZED EXNER SYSTEM
            </span>
          </div>
        </div>
      </header>

      {/* Main Plate Inspection Chamber */}
      <main className="max-w-7xl mx-auto p-4 sm:p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Symmetric Inkblot Canvas Simulation */}
          <div className="lg:col-span-7 bg-white border-2 border-black p-6 space-y-4 shadow-[6px_6px_0px_#000]">
            <div className="flex justify-between items-center text-xs font-mono text-neutral-600 border-b border-black pb-2">
              <span className="font-bold text-black">{currentPlate.plateNumber}</span>
              <span>ARCHETYPE: {currentPlate.archetype}</span>
            </div>

            {/* Bilateral Symmetric Inkblot Shape Simulation */}
            <div className="aspect-[4/3] w-full bg-[#fdfaf2] border border-neutral-300 rounded p-6 flex items-center justify-center relative overflow-hidden">
              {/* Left wing */}
              <div 
                className="w-32 h-44 bg-black rounded-tl-full rounded-bl-3xl opacity-90 transform -rotate-12 transition-transform duration-500 shadow-xl"
                style={{
                  clipPath: "polygon(0% 0%, 100% 20%, 80% 80%, 20% 100%, 0% 50%)",
                  filter: `blur(${Math.max(0, (100 - symmDensity) * 0.04)}px)`
                }}
              />
              {/* Center axis */}
              <div className="w-4 h-48 bg-neutral-900 mx-1 rounded-full opacity-80" />
              {/* Right wing (symmetric mirror) */}
              <div 
                className="w-32 h-44 bg-black rounded-tr-full rounded-br-3xl opacity-90 transform rotate-12 transition-transform duration-500 shadow-xl"
                style={{
                  clipPath: "polygon(100% 0%, 0% 20%, 20% 80%, 80% 100%, 100% 50%)",
                  filter: `blur(${Math.max(0, (100 - symmDensity) * 0.04)}px)`
                }}
              />

              {currentPlate.id === "PLATE-II" && (
                <div className="absolute top-8 w-12 h-12 bg-rose-700/80 rounded-full blur-xs" />
              )}
            </div>

            <div className="p-4 bg-[#f2eee3] border border-neutral-400 font-sans text-xs space-y-1">
              <span className="font-bold uppercase text-neutral-800">CLINICAL DIAGNOSTIC VALUE:</span>
              <p className="text-neutral-700 leading-relaxed font-serif">{currentPlate.diagnosticMeaning}</p>
            </div>
          </div>

          {/* Right: Projection Response Form & Interpretation Ledger */}
          <aside className="lg:col-span-5 bg-white border-2 border-black p-6 space-y-6 shadow-[6px_6px_0px_#000]">
            <h3 className="font-sans font-black text-sm uppercase text-black">
              FREE ASSOCIATION INQUIRY PHASE
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-mono text-neutral-600 block">
                WHAT MIGHT THIS BE? DESCRIBE WHAT YOU SEE:
              </label>
              <textarea 
                rows={3}
                value={userInterpretation}
                onChange={(e) => setUserInterpretation(e.target.value)}
                placeholder="Type your spontaneous associative perception..."
                className="w-full p-3 border border-black font-serif text-sm bg-[#faf8f2] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-neutral-200">
              <span className="text-xs font-mono font-bold uppercase block text-neutral-700">
                STATISTICAL POPULAR RESPONSES:
              </span>
              <ul className="space-y-1 text-xs font-sans">
                {currentPlate.popularInterpretations.map((interp, i) => (
                  <li key={i} className="p-2 bg-[#f6f3ea] border border-neutral-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-black" />
                    <span>{interp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Plate Selector Tabs */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest font-mono text-neutral-600">
            TEN STANDARDIZED DIAGNOSTIC PLATES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plates.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPlateId(p.id)}
                className={`text-left p-4 border-2 transition-all ${
                  p.id === selectedPlateId
                    ? "border-black bg-black text-white shadow-[4px_4px_0px_#888]"
                    : "border-black bg-white text-black hover:bg-neutral-100"
                }`}
              >
                <span className="text-[10px] font-mono uppercase font-bold block mb-1">{p.id}</span>
                <h4 className="font-sans font-bold text-sm uppercase mb-1">{p.dominantForm}</h4>
                <p className="text-xs truncate opacity-80">{p.archetype}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="psychological" />
    </div>
  );
};

export default RorschachPsychologicalProjectionMatrixWebsite;
