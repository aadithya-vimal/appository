'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock, Volume2, Share2, Bookmark, Sparkles, Feather } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const EducationalEssayReviewMagazineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#faf8f5] text-slate-800 font-serif selection:bg-amber-100 overflow-x-clip">
      <ThemeNavbar slug="educational-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Editorial Masthead */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur px-8 py-4 font-sans">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-amber-300">
                <Feather size={16} />
              </div>
              <span className="font-serif font-bold text-base tracking-tight text-slate-900">
                THE ATLANTIC SCHOLAR & ESSAY REVIEW
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-400">Issue № 142 • Autumn 2026</span>
          </div>
        </div>
      </header>

      {/* Main Essay Article */}
      <main className="max-w-3xl mx-auto px-6 py-12 space-y-8">
        {/* Header Block */}
        <div className="space-y-4 text-center">
          <div className="text-xs uppercase font-sans tracking-widest text-amber-800 font-bold">
            Pedagogy & The Philosophy of Science
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-serif text-slate-900 leading-tight">
            The Lost Art of Mathematical Intuition in the Age of Automated Proofs
          </h1>
          <p className="text-lg text-slate-600 italic">
            Why formal verification tools must coexist with heuristic visualization, tactile geometric models, and philosophical wonder.
          </p>

          <div className="flex items-center justify-center gap-4 pt-3 font-sans text-xs text-slate-500 border-t border-b border-slate-200 py-3">
            <span>By <strong>Prof. Vivienne Vance</strong></span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 12 min read</span>
            <span>•</span>
            <button
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className="text-amber-800 font-semibold hover:underline flex items-center gap-1"
            >
              <Volume2 size={13} /> {isPlayingAudio ? 'Pause Narration' : 'Listen (18:42)'}
            </button>
          </div>
        </div>

        {/* Essay Text with Drop Cap */}
        <div className="space-y-6 text-lg leading-relaxed text-slate-800 font-serif">
          <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-slate-900">
            When Henri Poincaré wrote in 1908 that &ldquo;it is by logic that we prove, but by intuition that we invent,&rdquo; he was defending an aspect of scientific cognition that cannot easily be reduced to formal token manipulation. In contemporary mathematical education, however, the pendulum has swung sharply toward formal symbolic rigor.
          </p>

          {/* Pull Quote */}
          <blockquote className="my-8 py-4 px-6 border-l-4 border-amber-800 bg-amber-50/50 italic text-xl text-slate-900 font-serif">
            &ldquo;A student may master every axiomatic derivation yet remain completely blind to the harmonic landscape that breathes life into the theorem.&rdquo;
          </blockquote>

          <p>
            To remedy this cognitive estrangement, modern curricula must revive the tactile geometric demonstrations pioneered by Felix Klein and the qualitative topological heuristics of Bernhard Riemann. When young researchers explore invariants through spatial transformations, proofs cease to be mere mechanical hurdles and become luminous revelations.
          </p>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="educational-editorial" />
    </div>
  );
};

export default EducationalEssayReviewMagazineWebsite;
