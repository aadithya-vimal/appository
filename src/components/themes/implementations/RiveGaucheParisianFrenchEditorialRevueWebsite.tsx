"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  BookOpen, 
  Sparkles, 
  Layers, 
  Feather, 
  Compass, 
  Bookmark, 
  Share2, 
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FrenchEditorialProps {
  isStandalone?: boolean;
}

export const RiveGaucheParisianFrenchEditorialRevueWebsite: React.FC<FrenchEditorialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeVolume, setActiveVolume] = useState<string>("TOME XLVIII");

  return (
    <div className={`relative min-h-screen bg-[#faf5e8] text-[#1c1815] font-serif selection:bg-[#990000] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="french-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <div className="bg-[#1c1815] text-[#faf5e8] py-1 px-6 text-[11px] font-mono tracking-widest uppercase flex justify-between">
        <span>REVUE DES DEUX RIVES // ÉDITIONS GALLIMARD STYLE</span>
        <span>PARIS &bull; SAINT-GERMAIN-DES-PRÉS</span>
        <span>ISSN 0029-456X</span>
      </div>

      {/* Iconic Blanche Cover Border Box */}
      <header className="border-b-2 border-[#1c1815] px-8 py-10">
        <div className="max-w-4xl mx-auto border-2 border-[#990000] p-8 text-center space-y-4 bg-[#fdfbf4] shadow-sm">
          <span className="text-xs font-mono uppercase tracking-widest text-[#990000] font-bold block">
            NOUVELLE REVUE FRANÇAISE &bull; FONDATEUR ANDRÉ GIDE
          </span>
          <h1 className="text-4xl sm:text-6xl font-normal uppercase tracking-widest text-black font-serif">
            LITTÉRATURE
          </h1>
          <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
            {activeVolume} &bull; SEPTEMBRE 2026 &bull; PARIS
          </div>
        </div>
      </header>

      {/* Main Literary Articles */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <span className="text-xs font-mono text-[#990000] font-bold uppercase tracking-widest block">
              ESSAI CRITIQUE // PHILOSOPHIE CONTEMPORAINE
            </span>

            <h2 className="text-3xl sm:text-5xl font-normal uppercase leading-tight tracking-tight text-black">
              L’ÉCRITURE ET LA DIFFÉRENCE: LA MÉMOIRE DE SAINT-GERMAIN-DES-PRÉS
            </h2>

            <p className="text-xl font-serif italic text-neutral-700 leading-snug">
              De Jean-Paul Sartre à Roland Barthes, le texte français s’affirme comme un espace souverain d’interrogation existentielle.
            </p>

            <div className="space-y-4 text-base leading-relaxed text-justify pt-4 border-t border-neutral-300">
              <p>
                L’édition littéraire française de la Rive Gauche se caractérise par une ascèse visuelle totale: couverture crème immaculée, double filet d’encadrement rouge garance, typographie Didot aux déliés d’une finesse extrême.
              </p>
              <p>
                Ce refus obstiné de l’illustration tapageuse place le mot au centre exclusif de l’attention. La pensée ne se consomme pas; elle s’explore dans le silence du papier chiffon.
              </p>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 bg-white border border-[#1c1815] p-6 space-y-6 shadow-sm font-sans">
            <h3 className="font-mono text-xs font-bold uppercase border-b border-neutral-300 pb-2 text-[#990000]">
              SOMMAIRE DU NUMÉRO
            </h3>

            <div className="space-y-4 text-xs font-serif">
              <div className="border-b border-neutral-200 pb-3">
                <span className="font-mono text-[10px] text-neutral-500 block uppercase">POÉSIE</span>
                <h4 className="font-bold text-sm text-black">Stéphane Mallarmé: Un coup de dés</h4>
                <span className="text-neutral-500 font-sans text-[11px] block mt-1">Étude typographique</span>
              </div>

              <div className="border-b border-neutral-200 pb-3">
                <span className="font-mono text-[10px] text-neutral-500 block uppercase">CINÉMA</span>
                <h4 className="font-bold text-sm text-black">La Nouvelle Vague &amp; Les Cahiers</h4>
                <span className="text-neutral-500 font-sans text-[11px] block mt-1">François Truffaut &bull; 1959</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="french-editorial" />
    </div>
  );
};

export default RiveGaucheParisianFrenchEditorialRevueWebsite;
