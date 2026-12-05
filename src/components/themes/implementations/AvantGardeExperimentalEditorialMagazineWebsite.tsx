"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  BookOpen, 
  Sparkles, 
  Scissors, 
  ArrowUpRight, 
  Layers, 
  Bookmark, 
  Share2, 
  Sliders, 
  Compass, 
  Volume2, 
  ChevronRight,
  Maximize2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface EditorialProps {
  isStandalone?: boolean;
}

export const AvantGardeExperimentalEditorialMagazineWebsite: React.FC<EditorialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [fontSizeScale, setFontSizeScale] = useState<number>(1.0);
  const [invertContrast, setInvertContrast] = useState<boolean>(false);

  return (
    <div className={`relative min-h-screen ${invertContrast ? "bg-black text-[#f0ede6]" : "bg-[#f7f5ee] text-[#111111]"} font-serif transition-colors duration-300 selection:bg-black selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="experimental-editorial" isStandalone={isStandalone} />
      <div id="hero">
      <div className="bg-black text-white py-1 px-4 text-[11px] font-mono tracking-widest uppercase flex justify-between">
        <span>AVANT-GARDE REVIEW // CRITICAL SPECULATION</span>
        <span>VOL. XXIV</span>
      </div>

      <header className="border-b-2 border-black px-6 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-baseline justify-between gap-4">
          <div>
            <h1 className="text-4xl sm:text-6xl font-black font-sans uppercase tracking-tighter leading-none">
              ÉCLAT<span className="font-serif italic font-normal text-rose-600 text-3xl sm:text-5xl">.revue</span>
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <button
              onClick={() => setInvertContrast(!invertContrast)}
              className="px-3 py-1 border border-black uppercase font-bold hover:bg-black hover:text-white transition-colors"
            >
              {invertContrast ? "LIGHT MODE" : "DARK INVERT"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 sm:p-8 space-y-6">
        <div className="space-y-4">
          <div className="text-xs font-mono text-rose-600 font-bold uppercase">ISSUE 09 // CRITICAL THEORY</div>
          <h2 className="text-2xl sm:text-4xl font-black font-sans uppercase leading-tight">
            THE DISINTEGRATION OF DIGITAL TASTE IN POST-INTERNET MONOCULTURE
          </h2>
          <p className="font-serif italic text-lg text-neutral-600">
            An interrogation into algorithmic homogenization and subversive counter-aesthetics.
          </p>

          <blockquote className="pl-4 border-l-4 border-rose-600 font-serif text-xl italic text-neutral-800 dark:text-neutral-200 my-4">
            &ldquo;When all design converges upon identical frictionless whitespace, friction becomes the only authentic aesthetic act.&rdquo;
          </blockquote>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-serif leading-relaxed text-sm pt-2">
            <p>
              The mid-2020s marked the apex of homogenized algorithmic curation. Every interface began to resemble an airport lounge: muted pastels, rounded pill containers, sanitized typography designed to soothe rather than provoke.
            </p>
            <p>
              Against this tranquilizing apparatus, radical editorial design asserts the primacy of conflict. Text is not merely an optical vessel for frictionless consumption; it is an active physical terrain of cognitive tension, asymmetry, and typographic defiance.
            </p>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="experimental-editorial" />
    </div>
  );
};

export default AvantGardeExperimentalEditorialMagazineWebsite;
