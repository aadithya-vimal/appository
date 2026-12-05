"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  BookOpen, 
  Sparkles, 
  Layers, 
  Scissors, 
  ArrowUpRight, 
  Compass, 
  Bookmark, 
  Share2, 
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface EuropeanEditorialProps {
  isStandalone?: boolean;
}

export const ContinentalEuropeanAvantGardeEditorialWebsite: React.FC<EuropeanEditorialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeLang, setActiveLang] = useState<"EN" | "FR" | "DE">("EN");

  return (
    <div className={`relative min-h-screen bg-[#f8f7f2] text-[#1a1816] font-serif selection:bg-[#1a1816] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="european-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <div className="bg-[#1a1816] text-white py-1.5 px-6 text-xs font-mono tracking-widest uppercase flex justify-between">
        <span>REVUE EUROPÉENNE // CONTINENTAL CULTURAL JOURNAL</span>
        <span>BERLIN &bull; PARIS &bull; ZÜRICH &bull; WIEN</span>
        <span>N° 148</span>
      </div>

      <header className="border-b-2 border-[#1a1816] px-8 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-baseline justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-1">
              [QUARTERLY OF LITERATURE &bull; PHILOSOPHY &bull; AESTHETICS]
            </span>
            <h1 className="text-4xl sm:text-6xl font-black font-sans uppercase tracking-tight text-black">
              CONTINENT<span className="font-serif italic font-normal text-rose-800 text-3xl sm:text-5xl">.eu</span>
            </h1>
          </div>

          <div className="flex gap-2 font-mono text-xs">
            {(["EN", "FR", "DE"] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setActiveLang(lang)}
                className={`px-2.5 py-1 border border-black font-bold uppercase transition-colors ${
                  activeLang === lang ? "bg-black text-white" : "bg-white text-black hover:bg-neutral-100"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Editorial Story */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="text-xs font-mono text-rose-800 font-bold uppercase">
              CRITICAL INQUIRY // ESSAI PHILOSOPHIQUE
            </div>

            <h2 className="text-3xl sm:text-5xl font-black font-sans uppercase leading-tight tracking-tight">
              THE CARTESIAN GRID IN CRISIS: RETHINKING EUROPEAN SPATIAL ORDER
            </h2>

            <p className="text-xl font-serif italic text-neutral-600 leading-snug">
              On the tension between Enlightenment rationalism, post-war reconstruction, and contemporary digital architecture.
            </p>

            <blockquote className="pl-6 border-l-4 border-rose-800 font-serif text-2xl italic text-neutral-800 my-6">
              &ldquo;Europe’s deepest cultural strength is its historical memory carved into stone, resisting the fleeting amnesia of modern monoculture.&rdquo;
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 font-serif leading-relaxed text-sm pt-4 border-t border-neutral-300 text-justify">
              <p>
                From the Haussmannian boulevards of 19th-century Paris to the Neue Sachlichkeit of Weimar Germany, European editorial and urban form has always maintained an intellectual dialectic between absolute structural order and literary lyricism.
              </p>
              <p>
                As digital interfaces replace paper broadsheets, European typography retains its uncompromising dedication to proportion, generous margins, and deep respect for the reader’s contemplative focus.
              </p>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 bg-white border-2 border-black p-6 space-y-6 shadow-[6px_6px_0px_#000]">
            <h3 className="font-mono text-xs font-black uppercase border-b-2 border-black pb-2 text-rose-800">
              IN THIS ISSUE
            </h3>

            <div className="space-y-4 text-xs font-sans">
              <div className="border-b border-neutral-200 pb-3">
                <span className="text-[10px] font-mono text-neutral-500 block uppercase">VIENNA ESSAY</span>
                <h4 className="font-bold text-sm text-black uppercase">Adolf Loos &amp; The Phantom of Ornament</h4>
                <span className="text-neutral-500 mt-1 block">Prof. Klaus Von Richter &bull; 8 min</span>
              </div>

              <div className="border-b border-neutral-200 pb-3">
                <span className="text-[10px] font-mono text-neutral-500 block uppercase">PARIS DISPATCH</span>
                <h4 className="font-bold text-sm text-black uppercase">Roland Barthes &amp; The Rhetoric of Image</h4>
                <span className="text-neutral-500 mt-1 block">Camille Laurent &bull; 14 min</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="european-editorial" />
    </div>
  );
};

export default ContinentalEuropeanAvantGardeEditorialWebsite;
