"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Scissors, 
  Shuffle, 
  Sparkles, 
  Layers, 
  Volume2, 
  RotateCcw, 
  Compass, 
  Zap, 
  Flame,
  AlertCircle
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DadaPoem {
  id: string;
  title: string;
  author: string;
  year: string;
  poemText: string[];
  manifestoExcerpt: string;
}

interface AbsurdistProps {
  isStandalone?: boolean;
}

export const DadaistAbsurdistNonsenseEngineWebsite: React.FC<AbsurdistProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activePoemId, setActivePoemId] = useState<string>("DADA-01");
  const [randomSalt, setRandomSalt] = useState<number>(1);

  const poems: DadaPoem[] = [
    {
      id: "DADA-01",
      title: "KARAWANE (SOUND POEM)",
      author: "Hugo Ball // Cabaret Voltaire",
      year: "1916",
      poemText: [
        "jolifanto bambla o falli bambla",
        "grossiga m’pfa habla horem",
        "égiga goramen higo bloiko",
        "russula huju hollaka hollala"
      ],
      manifestoExcerpt: "I don’t want words that other people have invented. I want my own stuff, my own rhythm."
    },
    {
      id: "DADA-02",
      title: "TO MAKE A DADAIST POEM",
      author: "Tristan Tzara // Dada Manifesto",
      year: "1920",
      poemText: [
        "Take a newspaper. Take some scissors.",
        "Choose an article as long as you want your poem to be.",
        "Cut out the article. Then cut out each of the words.",
        "Put them in a bag. Shake gently."
      ],
      manifestoExcerpt: "DADA DOES NOT MEAN ANYTHING. Logic is a complication. Logic is always false."
    },
    {
      id: "DADA-03",
      title: "GADJI BERI BIMBA",
      author: "Hugo Ball // Zurich",
      year: "1916",
      poemText: [
        "gadji beri bimba glandridi",
        "laula lonni cadori gadjama",
        "a bim beri glassala gaga",
        "m’o bimba o bimba glandridi"
      ],
      manifestoExcerpt: "With these sound poems we wished to renounce the language that had been ravaged and corrupted by journalism."
    }
  ];

  const currentPoem = poems.find((p) => p.id === activePoemId) || poems[0];

  return (
    <div className={`relative min-h-screen bg-[#ffee32] text-[#202020] font-sans selection:bg-black selection:text-[#ffee32] ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="absurdist" isStandalone={isStandalone} />
      <div id="hero">
      {/* Dadaist Top Tape */}
      <header className="border-b-4 border-black bg-black text-white px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-rose-600 text-white font-black flex items-center justify-center transform -rotate-6">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tighter transform -rotate-1">
                DADA // THE ABSURDIST NONSENSE ENGINE
              </h1>
              <p className="text-xs text-yellow-300 font-mono">
                CABARET VOLTAIRE ZURICH (1916) &bull; ANTI-ART &bull; ANTI-LOGIC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <button
              onClick={() => setRandomSalt(s => s + 1)}
              className="px-3 py-1.5 bg-yellow-300 text-black border-2 border-white font-black uppercase hover:bg-white transition-colors"
            >
              <Shuffle className="w-3.5 h-3.5 inline mr-1" /> Shake The Bag
            </button>
          </div>
        </div>
      </header>

      {/* Main Chaotic Workbench */}
      <main className="max-w-7xl mx-auto p-6 sm:p-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Sound Poem Stage */}
          <div className="lg:col-span-8 bg-white border-4 border-black p-6 sm:p-8 space-y-6 shadow-[10px_10px_0px_#000]">
            <div className="flex justify-between items-center text-xs font-mono border-b-2 border-black pb-3">
              <span className="font-black bg-black text-white px-2 py-0.5">{currentPoem.id}</span>
              <span className="font-bold">{currentPoem.author}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight transform rotate-1">
              {currentPoem.title}
            </h2>

            {/* Cut-up Lines with random rotation */}
            <div className="p-6 bg-[#f7f5ec] border-2 border-dashed border-black space-y-3 font-serif text-lg sm:text-2xl">
              {currentPoem.poemText.map((line, idx) => (
                <div 
                  key={idx}
                  className="bg-white p-2.5 border-2 border-black inline-block mr-2 mb-2 font-mono font-bold uppercase shadow-[4px_4px_0px_#000]"
                  style={{
                    transform: `rotate(${((idx * 3 + randomSalt) % 7) - 3}deg)`
                  }}
                >
                  {line}
                </div>
              ))}
            </div>

            <div className="p-4 bg-yellow-200 border-2 border-black font-sans text-xs italic space-y-1">
              <span className="font-bold uppercase not-italic block text-black">MANIFESTO PRINCIPLE:</span>
              <p>&ldquo;{currentPoem.manifestoExcerpt}&rdquo;</p>
            </div>
          </div>

          {/* Right Dada Collage Sidebar */}
          <aside className="lg:col-span-4 bg-white border-4 border-black p-6 space-y-6 shadow-[8px_8px_0px_#e11d48]">
            <h3 className="font-black text-sm uppercase border-b-2 border-black pb-2">
              DADA CUT-UP ARCHIVES
            </h3>

            <div className="space-y-3">
              {poems.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePoemId(p.id)}
                  className={`w-full text-left p-3.5 border-2 transition-all ${
                    p.id === activePoemId
                      ? "border-black bg-black text-yellow-300 font-bold shadow-[4px_4px_0px_#ffee32]"
                      : "border-black bg-[#faf8f0] hover:bg-white"
                  }`}
                >
                  <div className="text-[10px] font-mono uppercase">{p.year} // {p.id}</div>
                  <h4 className="font-black text-sm uppercase leading-snug">{p.title}</h4>
                  <div className="text-xs truncate opacity-80 mt-1">{p.author}</div>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="absurdist" />
    </div>
  );
};

export default DadaistAbsurdistNonsenseEngineWebsite;
