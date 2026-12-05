"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sparkles, 
  Layers, 
  Crown, 
  Compass, 
  Gem, 
  RotateCw, 
  Heart, 
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ParisianProps {
  isStandalone?: boolean;
}

export const HaussmannianAtelierParisianBoutiqueWebsite: React.FC<ParisianProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeAtelier, setActiveAtelier] = useState<"vendome" | "montaigne" | "marais">("vendome");

  return (
    <div className={`relative min-h-screen bg-[#fcfaf7] text-[#241f1c] font-serif selection:bg-[#c9a227] selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="parisian" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Parisian Header */}
      <header className="border-b border-[#e5dfd5] bg-[#fcfaf7]/90 backdrop-blur px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#c9a227] text-black flex items-center justify-center font-bold">
              <Gem className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-light tracking-widest uppercase text-[#1c1815]">
                MAISON HAUSSMANN // ATELIER PLACE VENDÔME
              </h1>
              <p className="text-xs text-neutral-500 font-mono">
                HAUTE JOAILLERIE &bull; PIERRE DE TAILLE &bull; PARIS IER
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#f4ece1] text-[#917217] font-bold">
              ATELIER D’ART DE FRANCE
            </span>
          </div>
        </div>
      </header>

      {/* Main Luxury Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-light tracking-wide text-[#1c1815] leading-tight">
              Cut limestone ashlar and <br />
              <span className="italic text-[#c9a227]">wrought-iron balcony filigree.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4a423b] leading-relaxed">
              Echoing Baron Haussmann’s grand 19th-century boulevards, where proportion, symmetry, and noble materials create an eternal architectural symphony. Point de Hongrie oak parquet, delicate gilded moldings, and custom haute horlogerie masterworks.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#e5dfd5] text-xs font-sans">
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#917217] font-bold block uppercase">PIERRE DE TAILLE</span>
                <p className="text-neutral-700 font-serif">Cream limestone quarried in Saint-Maximin glowing with golden afternoon warmth.</p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#917217] font-bold block uppercase">FERRONNERIE D’ART</span>
                <p className="text-neutral-700 font-serif">Intricate cast-iron floral balustrades adorning second and fifth-floor piano nobile.</p>
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#917217] font-bold block uppercase">SAVOIR-FAIRE</span>
                <p className="text-neutral-700 font-serif">Generations of master jewelers and lapidaries working under historic skylights.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border border-[#e5dfd5] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-mono text-xs font-bold uppercase text-neutral-600 border-b border-[#f0eae0] pb-2">
              PARISIAN ATELIER SALONS
            </h3>

            <div className="space-y-2 font-sans text-xs">
              {(["vendome", "montaigne", "marais"] as const).map((salon) => (
                <button
                  key={salon}
                  onClick={() => setActiveAtelier(salon)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    activeAtelier === salon
                      ? "border-[#c9a227] bg-[#fbf7ee] font-bold text-black"
                      : "border-[#ede7dc] text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span className="uppercase font-mono text-[10px] text-[#917217] block">
                    {salon === "vendome" ? "Place Vendôme // Haute Joaillerie" : salon === "montaigne" ? "Avenue Montaigne // Haute Couture" : "Rue Vieille du Temple // Marais Atelier"}
                  </span>
                  <span className="font-serif text-sm">
                    {salon === "vendome" ? "Octagonal plaza of master jewelers" : salon === "montaigne" ? "Grand salons of classical French fashion" : "17th-century private mansion stone vault"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="parisian" />
    </div>
  );
};

export default HaussmannianAtelierParisianBoutiqueWebsite;
