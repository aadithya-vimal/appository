'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Bookmark, CheckCircle2, ChevronLeft, ChevronRight, HelpCircle, Highlighter, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const InteractiveDigitalTextbookWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);

  return (
    <div className="relative min-h-screen bg-[#fdfcf9] text-slate-800 font-serif selection:bg-amber-200 overflow-x-clip">
      <ThemeNavbar slug="textbook" isStandalone={isStandalone} />
      <div id="hero">
      {/* Textbook Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-3.5 font-sans">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div>
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Principles of Modern Quantum Mechanics • Chapter 4
              </div>
              <h1 className="text-sm font-bold text-slate-900">
                §4.2 The Harmonic Oscillator & Creation-Annihilation Operators
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button className="p-1.5 rounded hover:bg-slate-100 text-slate-600">
              <Highlighter size={16} />
            </button>
            <button className="p-1.5 rounded hover:bg-slate-100 text-slate-600">
              <Bookmark size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Textbook Page */}
      <main className="max-w-5xl mx-auto px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Chapter Text Column */}
          <div className="lg:col-span-8 space-y-6 text-base leading-relaxed text-slate-800">
            <h2 className="text-2xl font-bold font-serif text-slate-950">
              4.2 Algebraic Solution of the Simple Harmonic Oscillator
            </h2>

            <p>
              In quantum mechanics, the one-dimensional harmonic oscillator serves as an indispensable prototype for vibrational degrees of freedom, electromagnetic radiation fields, and quantum field theory. The Hamiltonian operator is formulated as:
            </p>

            {/* Fenced Math Formula Box */}
            <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-5 my-4 text-center font-mono text-sm text-amber-950">
              H&#770; = (p&#770;² / 2m) + (1/2)mω²x&#770;² = ħω (a&#770;† a&#770; + 1/2)
            </div>

            <p>
              Rather than solving the second-order Schrödinger differential equation in coordinate representation via Hermite polynomials, Paul Dirac introduced the dimensionless ladder operators, defined as:
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-xs space-y-1 text-slate-700">
              <div>a&#770; = √(mω / 2ħ) (x&#770; + i p&#770; / mω) — (Annihilation / Lowering Operator)</div>
              <div>a&#770;† = √(mω / 2ħ) (x&#770; - i p&#770; / mω) — (Creation / Raising Operator)</div>
            </div>

            <p>
              The commutator between these operators yields the fundamental bosonic commutation relation: <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-sm">[a&#770;, a&#770;†] = 1</code>.
            </p>

            {/* Embedded Interactive Concept Quiz */}
            <div className="bg-white border-2 border-indigo-100 rounded-xl p-6 mt-8 shadow-sm font-sans space-y-4">
              <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider">
                <HelpCircle size={16} /> Interactive Concept Check
              </div>
              <h3 className="text-sm font-bold text-slate-900">
                What is the eigenvalue of the Hamiltonian H&#770; when acting upon the ground state |0⟩?
              </h3>

              <div className="space-y-2 text-xs">
                {[
                  { text: '0 (Zero energy ground state)', correct: false },
                  { text: '1/2 ħω (Zero-point quantum vacuum fluctuation energy)', correct: true },
                  { text: '1 ħω', correct: false },
                  { text: 'Undefined without boundary conditions', correct: false },
                ].map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedAnswer(idx);
                      setShowAnswer(true);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      selectedAnswer === idx
                        ? option.correct
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                          : 'bg-red-50 border-red-500 text-red-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {option.text}
                  </button>
                ))}
              </div>

              {showAnswer && (
                <div className="text-xs p-3 rounded-lg bg-indigo-50 text-indigo-900 border border-indigo-200 leading-relaxed">
                  <strong>Explanation:</strong> Because a&#770;|0⟩ = 0, the number operator N&#770; = a&#770;†a&#770; yields zero, leaving the persistent ground state zero-point energy E₀ = (1/2)ħω.
                </div>
              )}
            </div>
          </div>

          {/* Margin Notes Column */}
          <div className="lg:col-span-4 font-sans text-xs space-y-6">
            <div className="bg-amber-50/50 border-l-2 border-amber-400 p-4 rounded-r-lg space-y-1.5 text-slate-700">
              <div className="font-bold text-amber-900 uppercase text-[10px]">Historical Note</div>
              <p className="leading-snug">
                Paul Dirac pioneered operator methods in 1925, showing that matrix mechanics and wave mechanics were mathematically isomorphic.
              </p>
            </div>

            <div className="bg-slate-50 border-l-2 border-indigo-400 p-4 rounded-r-lg space-y-1.5 text-slate-700">
              <div className="font-bold text-indigo-900 uppercase text-[10px]">Vocabulary Flashcard</div>
              <p className="font-semibold text-slate-900">Zero-Point Energy (ZPE)</p>
              <p className="leading-snug">
                The lowest possible energy that a quantum mechanical physical system may possess, mandated by Heisenberg&apos;s uncertainty principle.
              </p>
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="textbook" />
    </div>
  );
};

export default InteractiveDigitalTextbookWebsite;
