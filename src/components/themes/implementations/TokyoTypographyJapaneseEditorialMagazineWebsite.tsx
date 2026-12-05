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
  Sliders, 
  Bookmark, 
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface JapaneseEditorialProps {
  isStandalone?: boolean;
}

export const TokyoTypographyJapaneseEditorialMagazineWebsite: React.FC<JapaneseEditorialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeIssue, setActiveIssue] = useState<string>("ISSUE 42 // TOKYO GRAPHIC CULTURE");

  return (
    <div className={`relative min-h-screen bg-[#faf8f5] text-[#111111] font-sans selection:bg-rose-600 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="japanese-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Editorial Ribbon */}
      <div className="bg-black text-white px-6 py-1.5 text-xs font-mono tracking-widest flex justify-between uppercase">
        <span>TOKYO DESIGN REVIEW // 東京デザイン批評</span>
        <span>MONTHLY JOURNAL &bull; VOL. 84</span>
        <span>ISSN 1340-928X</span>
      </div>

      {/* Main Masthead Header */}
      <header className="border-b-2 border-black px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-baseline justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-rose-600 font-bold tracking-widest uppercase block mb-1">
              [CONTEMPORARY JAPANESE TYPOGRAPHIC SPECULATION]
            </span>
            <h1 className="text-5xl sm:text-7xl font-black uppercase tracking-tighter leading-none">
              銀座<span className="text-rose-600">.</span>EDITORIAL
            </h1>
          </div>

          <div className="font-mono text-xs text-neutral-600">
            KYOTO &bull; TOKYO &bull; OSAKA // PRINT ARCHIVE
          </div>
        </div>
      </header>

      {/* Hero Showcase Grid */}
      <main className="max-w-7xl mx-auto p-6 sm:p-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Editorial Story */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex gap-4 items-center text-xs font-mono text-rose-600 font-bold">
              <span>SPECIAL FEATURE // 特集</span>
              <span>12 MIN READ</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase leading-tight tracking-tight">
              KANJI &amp; LATIN: THE DUAL-SYSTEM HARMONICS OF TOKYO GRAPHIC DESIGN
            </h2>

            <p className="font-serif text-lg text-neutral-700 leading-relaxed">
              Balancing ideographic Chinese characters, phonetic Katakana syllabaries, and Latin typefaces within a singular rigid grid system requires a unique understanding of optical visual density.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t-2 border-black font-serif text-sm leading-relaxed text-neutral-800">
              <p>
                In Western typography, the baseline dictates the rhythm of text. In Japanese editorial typesetting, characters occupy square em-boxes, allowing dynamic switching between horizontal (yokogaki) and vertical (tategaki) flows.
              </p>
              <p>
                Leading studios in Shibuya and Ginza masterfully combine high-contrast Mincho serif typefaces with bold brutalist sans-serifs, creating editorial layouts that are simultaneously classical and futurist.
              </p>
            </div>
          </div>

          {/* Right Japanese Micro-Grid Sidebar */}
          <aside className="lg:col-span-4 bg-white border-2 border-black p-6 space-y-6 shadow-[6px_6px_0px_#000]">
            <h3 className="font-mono text-xs font-black uppercase border-b-2 border-black pb-2 text-rose-600">
              FEATURED ESSAYS IN THIS NUMBER
            </h3>

            <div className="space-y-4 text-xs font-sans">
              <div className="border-b border-neutral-200 pb-3">
                <span className="text-[10px] font-mono text-neutral-500 block">ESSAY 01</span>
                <h4 className="font-bold text-sm text-black uppercase">The Legacy of Yusaku Kamekura</h4>
                <p className="text-neutral-600 mt-1">Olympics 1964 and the birth of modern Japanese corporate branding.</p>
              </div>

              <div className="border-b border-neutral-200 pb-3">
                <span className="text-[10px] font-mono text-neutral-500 block">ESSAY 02</span>
                <h4 className="font-bold text-sm text-black uppercase">Ikko Tanaka: Tea Ceremony in Poster Art</h4>
                <p className="text-neutral-600 mt-1">Geometrical Nihonga abstraction in high-speed offset printing.</p>
              </div>
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="japanese-editorial" />
    </div>
  );
};

export default TokyoTypographyJapaneseEditorialMagazineWebsite;
