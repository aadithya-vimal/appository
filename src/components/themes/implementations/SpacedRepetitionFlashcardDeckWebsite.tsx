'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Layers, RotateCw, Check, X, Sparkles, Brain, Award, BarChart2 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface Flashcard {
  id: number;
  question: string;
  answer: string;
  leitnerBox: number;
  easeFactor: number;
  intervalDays: number;
}

const DECK: Flashcard[] = [
  { id: 1, question: 'What is the Byzantine Generals Problem in distributed computing?', answer: 'A condition where distributed components must agree on a concerted strategy in the presence of uncoordinated or malicious failures without a central arbiter.', leitnerBox: 4, easeFactor: 2.6, intervalDays: 14 },
  { id: 2, question: 'How does Epigenetic CpG Island Methylation repress gene transcription?', answer: 'Hypermethylation of cytosine residues at CpG promoter sites recruits methyl-CpG-binding domain (MBD) proteins and histone deacetylases (HDACs), inducing chromatin condensation into inactive heterochromatin.', leitnerBox: 2, easeFactor: 2.3, intervalDays: 3 },
  { id: 3, question: 'What is the time complexity of building a Max-Heap from an unsorted array of N elements?', answer: 'O(N) linear time using Floyd\'s bottom-up heapify algorithm, rather than O(N log N).', leitnerBox: 5, easeFactor: 2.8, intervalDays: 30 },
];

export const SpacedRepetitionFlashcardDeckWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [cardsReviewed, setCardsReviewed] = useState<number>(14);

  const currentCard = DECK[currentIndex % DECK.length];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % DECK.length);
    setCardsReviewed((prev) => prev + 1);
  };

  return (
    <div className="relative min-h-screen bg-[#0a0f1d] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="flashcard" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0f172a]/95 backdrop-blur border-b border-cyan-900/40 px-6 py-3.5">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-cyan-950/50">
                <Layers size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  ANKI-PRO SPACED REPETITION ENGINE
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-700/50">
                    SM-2 Algorithm
                  </span>
                </h1>
                <p className="text-[11px] text-cyan-300/70">Leitner 5-Box Memory Retention & Active Recall Trainer</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded border border-cyan-600/40">
              Retention Rate: 94.2%
            </span>
          </div>
        </div>
      </header>

      {/* Main Flashcard Viewport */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        {/* Flashcard Card */}
        <div
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative aspect-[16/10] max-h-[380px] w-full bg-gradient-to-br from-[#111c33] via-[#0d1629] to-[#0a101f] border-2 border-cyan-500/40 hover:border-cyan-400 rounded-3xl p-8 flex flex-col justify-between cursor-pointer transition-all shadow-2xl shadow-cyan-950/40 select-none group"
        >
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
              Leitner Box {currentCard.leitnerBox} of 5
            </span>
            <span className="flex items-center gap-1 text-cyan-300">
              <RotateCw size={13} className="group-hover:rotate-180 transition-transform duration-500" /> Click to Flip
            </span>
          </div>

          <div className="text-center space-y-4 my-auto px-4">
            <div className="text-[11px] uppercase font-mono tracking-widest text-cyan-400">
              {isFlipped ? 'ANSWER KEY' : 'QUESTION'}
            </div>
            <div className="text-xl md:text-2xl font-bold text-white leading-relaxed">
              {isFlipped ? currentCard.answer : currentCard.question}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-slate-500 pt-4 border-t border-slate-800/80">
            <span>Ease Factor: {currentCard.easeFactor}x</span>
            <span>Next Interval: {currentCard.intervalDays} Days</span>
          </div>
        </div>

        {/* Recall Quality Grading Buttons */}
        {isFlipped ? (
          <div className={`grid gap-3 text-xs font-bold ${isMobileView ? "grid-cols-1" : "grid-cols-4"}`}>
            <button
              onClick={handleNext}
              className="py-3 rounded-xl bg-red-950/80 hover:bg-red-900 border border-red-800 text-red-300 transition-colors"
            >
              <div>Again</div>
              <div className="text-[10px] font-normal font-mono opacity-70 mt-0.5">&lt; 10 min</div>
            </button>
            <button
              onClick={handleNext}
              className="py-3 rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-800 text-amber-300 transition-colors"
            >
              <div>Hard</div>
              <div className="text-[10px] font-normal font-mono opacity-70 mt-0.5">2 Days</div>
            </button>
            <button
              onClick={handleNext}
              className="py-3 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 transition-colors"
            >
              <div>Good</div>
              <div className="text-[10px] font-normal font-mono opacity-70 mt-0.5">7 Days</div>
            </button>
            <button
              onClick={handleNext}
              className="py-3 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 transition-colors"
            >
              <div>Easy</div>
              <div className="text-[10px] font-normal font-mono opacity-70 mt-0.5">21 Days</div>
            </button>
          </div>
        ) : (
          <div className="text-center">
            <button
              onClick={() => setIsFlipped(true)}
              className="px-8 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-all shadow-lg shadow-cyan-950/50"
            >
              Show Answer (Spacebar)
            </button>
          </div>
        )}
      </main>
      </div>
      <ThemeEcosystemSuite slug="flashcard" />
    </div>
  );
};

export default SpacedRepetitionFlashcardDeckWebsite;
