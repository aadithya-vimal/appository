'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Video, MessageSquare, ThumbsUp, HelpCircle, Users, CheckCircle, Presentation, ChevronRight, ChevronLeft } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AudienceQuestion {
  id: number;
  student: string;
  question: string;
  upvotes: number;
  answered: boolean;
}

const QUESTIONS: AudienceQuestion[] = [
  { id: 1, student: 'Liam K. (Row 4)', question: 'Could you re-explain why the gradient vanishes in deep Sigmoid networks compared to ReLU?', upvotes: 28, answered: true },
  { id: 2, student: 'Maya R. (Remote)', question: 'Is the LayerNorm scale factor γ initialized to 1 or learned during warm-up steps?', upvotes: 19, answered: false },
  { id: 3, student: 'Devon S. (Row 12)', question: 'How does multi-head attention preserve permutation equivariance along the sequence length?', upvotes: 14, answered: false },
];

export const UniversityAuditoriumLectureHallWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [currentSlide, setCurrentSlide] = useState<number>(14);
  const totalSlides = 38;
  const [questions, setQuestions] = useState<AudienceQuestion[]>(QUESTIONS);

  const upvote = (id: number) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, upvotes: q.upvotes + 1 } : q)));
  };

  return (
    <div className="relative min-h-screen bg-[#0d1117] text-slate-200 font-sans selection:bg-indigo-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="lecture" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#161b22] border-b border-slate-800 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-400 font-semibold border border-slate-700 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🏛️</span>
              <div>
                <h1 className="text-sm font-bold text-white tracking-tight">
                  TURING AUDITORIUM • CS-229 LIVE HYBRID LECTURE
                </h1>
                <p className="text-[10px] text-slate-400">Deep Learning Architectures & Transformer Attention Mechanics • Prof. Andrew Ng</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded border border-emerald-800 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              Live Stream Active (342 Attending)
            </span>
          </div>
        </div>
      </header>

      {/* Main Lecture Split View */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Slide & Presenter Notes */}
          <div className="lg:col-span-8 space-y-4">
            {/* Slide Presentation Viewport */}
            <div className="relative aspect-video bg-[#05070a] border border-slate-800 rounded-2xl flex flex-col justify-between p-8 shadow-2xl">
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span className="font-mono font-bold text-indigo-400">Lecture 7 • Transformer Attention</span>
                <span className="font-mono">Slide {currentSlide} of {totalSlides}</span>
              </div>

              <div className="text-center space-y-4 max-w-xl mx-auto">
                <h2 className="text-2xl font-bold text-white">Scaled Dot-Product Self-Attention</h2>
                <div className="bg-[#121620] border border-indigo-900/50 p-4 rounded-xl font-mono text-sm text-indigo-300">
                  Attention(Q, K, V) = softmax( (Q Kᵀ) / √d_k ) V
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Dividing by the square root of key dimension d_k counteracts extremely small softmax gradients that occur at high dimensions.
                </p>
              </div>

              {/* Slide Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-900 text-xs">
                <button
                  onClick={() => setCurrentSlide((prev) => Math.max(1, prev - 1))}
                  className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1"
                >
                  <ChevronLeft size={13} /> Previous Slide
                </button>
                <span className="text-slate-500 font-mono">Synced with Presenter Audio</span>
                <button
                  onClick={() => setCurrentSlide((prev) => Math.min(totalSlides, prev + 1))}
                  className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white font-bold flex items-center gap-1"
                >
                  Next Slide <ChevronRight size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Live Q&A and Polls */}
          <div className="lg:col-span-4 bg-[#161b22] border border-slate-800 rounded-xl p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <MessageSquare size={14} className="text-indigo-400" /> Live Audience Q&A Board
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">Ranked by Upvotes</span>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {questions.map((q) => (
                  <div key={q.id} className="p-3 bg-[#0d1117] border border-slate-800 rounded-lg space-y-1.5">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400 font-semibold">{q.student}</span>
                      <button
                        onClick={() => upvote(q.id)}
                        className="px-2 py-0.5 rounded bg-slate-800 hover:bg-indigo-950 text-indigo-300 flex items-center gap-1 font-mono font-bold"
                      >
                        <ThumbsUp size={11} /> {q.upvotes}
                      </button>
                    </div>
                    <p className="text-xs text-slate-200 leading-snug">{q.question}</p>
                    {q.answered && (
                      <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-semibold">
                        <CheckCircle size={11} /> Answered by Professor
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800">
              <input
                type="text"
                placeholder="Ask question to the auditorium..."
                className="w-full bg-[#0d1117] border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="lecture" />
    </div>
  );
};

export default UniversityAuditoriumLectureHallWebsite;
