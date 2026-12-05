"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sparkles, 
  Eye, 
  HelpCircle, 
  Layers, 
  Compass, 
  Sun, 
  Moon, 
  Maximize2, 
  ChevronRight,
  Shuffle
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SurrealParadox {
  id: string;
  title: string;
  frenchTitle: string;
  year: string;
  paradoxStatement: string;
  description: string;
}

interface SurrealProps {
  isStandalone?: boolean;
}

export const MagritteSurrealDreamlogicInterfaceWebsite: React.FC<SurrealProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeParadoxId, setActiveParadoxId] = useState<string>("SUR-01");
  const [isDayInsideNight, setIsDayInsideNight] = useState<boolean>(true);

  const paradoxes: SurrealParadox[] = [
    {
      id: "SUR-01",
      title: "THE TREACHERY OF IMAGES",
      frenchTitle: "La Trahison des images",
      year: "1929",
      paradoxStatement: "Ceci n’est pas une interface. (This is not an interface.)",
      description: "A button that resembles an interactive control is not a button; it is merely a representation of pixels on a luminous surface."
    },
    {
      id: "SUR-02",
      title: "THE EMPIRE OF LIGHT",
      frenchTitle: "L’Empire des lumières",
      year: "1954",
      paradoxStatement: "A midday azure sky illuminated over a nocturnal street illuminated by a solitary gas lamp.",
      description: "Day and night coexist within the same viewport without temporal conflict or logical contradiction."
    },
    {
      id: "SUR-03",
      title: "THE SON OF MAN",
      frenchTitle: "Le Fils de l’homme",
      year: "1964",
      paradoxStatement: "Everything we see hides another thing, we always want to see what is hidden by what we see.",
      description: "A green apple floating before the eyes obscures the face while the left eye subtly peeks through the leaves."
    }
  ];

  const currentParadox = paradoxes.find((p) => p.id === activeParadoxId) || paradoxes[0];

  return (
    <div className={`relative min-h-screen ${isDayInsideNight ? "bg-[#1a2b4c]" : "bg-[#87ceeb]"} text-[#ffffff] font-serif selection:bg-rose-600 selection:text-white transition-colors duration-500 ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="surreal-interface" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Surrealist Masthead */}
      <header className="border-b border-white/20 bg-black/40 backdrop-blur px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white text-black font-bold flex items-center justify-center shadow-lg">
              <Eye className="w-4 h-4 text-black" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight uppercase text-white font-sans">
                MAGRITTE // SURREALIST DREAMLOGIC
              </h1>
              <p className="text-xs text-white/70 italic">
                Ceci n’est pas un site web &bull; Bruxelles / Paris
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-sans">
            <button
              onClick={() => setIsDayInsideNight(!isDayInsideNight)}
              className="px-3 py-1 rounded bg-white/20 hover:bg-white/30 border border-white/40 text-white font-bold transition-all"
            >
              {isDayInsideNight ? "Switch to Empire of Daylight" : "Switch to Nocturnal Sky"}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Paradox Stage */}
      <main className="max-w-7xl mx-auto p-6 sm:p-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Visual Box */}
          <div className="lg:col-span-8 bg-black/60 border-2 border-white/30 rounded-2xl p-6 sm:p-10 space-y-6 shadow-2xl backdrop-blur">
            <div className="flex justify-between items-center text-xs font-mono text-white/60 border-b border-white/20 pb-3">
              <span className="font-bold text-white">{currentParadox.id} // {currentParadox.year}</span>
              <span className="italic">{currentParadox.frenchTitle}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black font-sans uppercase tracking-tight text-white leading-none">
              {currentParadox.title}
            </h2>

            <blockquote className="text-xl sm:text-2xl font-serif italic text-amber-300 pl-4 border-l-4 border-amber-300">
              &ldquo;{currentParadox.paradoxStatement}&rdquo;
            </blockquote>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed font-sans">
              {currentParadox.description}
            </p>

            <div className="pt-4 border-t border-white/20 flex flex-wrap gap-3 font-sans text-xs">
              <div className="px-3 py-1.5 rounded bg-white/10 border border-white/20">
                ONTOLOGICAL DISPLACEMENT: ACTIVE
              </div>
              <div className="px-3 py-1.5 rounded bg-white/10 border border-white/20">
                BELGIAN SURREALISM (1924–1967)
              </div>
            </div>
          </div>

          {/* Right Floating Surreal Apple Illustration */}
          <div className="lg:col-span-4 bg-white/10 border-2 border-white/30 rounded-2xl p-6 text-center space-y-4 backdrop-blur">
            <div className="aspect-square bg-gradient-to-tr from-sky-400 to-blue-600 rounded-xl flex flex-col items-center justify-center p-4 relative overflow-hidden border border-white/40">
              {/* Floating Green Apple */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-600 to-lime-400 border-2 border-white shadow-2xl flex items-center justify-center animate-bounce">
                <span className="text-[10px] text-black font-bold font-sans">APPLE</span>
              </div>
              <span className="text-xs font-sans uppercase tracking-wider text-white font-bold mt-4">
                THE FLOATING SIGNIFIER
              </span>
            </div>
          </div>
        </div>

        {/* Paradox Gallery Tabs */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest font-sans text-white/80">
            SURREALIST MANIFESTO COLLECTION
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {paradoxes.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveParadoxId(p.id)}
                className={`text-left p-5 rounded-xl border transition-all ${
                  p.id === activeParadoxId
                    ? "border-amber-300 bg-white/20 shadow-xl"
                    : "border-white/20 bg-black/30 hover:bg-black/50"
                }`}
              >
                <span className="text-[10px] font-mono text-amber-300 font-bold block mb-1">
                  {p.id} &bull; {p.year}
                </span>
                <h4 className="font-bold font-sans text-base text-white mb-1 uppercase">{p.title}</h4>
                <p className="text-xs italic text-white/80 truncate">{p.frenchTitle}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="surreal-interface" />
    </div>
  );
};

export default MagritteSurrealDreamlogicInterfaceWebsite;
