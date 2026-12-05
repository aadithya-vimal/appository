'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Award, FileText, CheckCircle2, Search, Download, ExternalLink } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface JournalArticle {
  doi: string;
  volume: string;
  title: string;
  authors: string;
  abstract: string;
  downloads: number;
  openAccess: boolean;
}

const ARTICLES: JournalArticle[] = [
  {
    doi: '10.1093/scholarly/2026.04.019',
    volume: 'Vol. 48, Issue 2 (Spring 2026)',
    title: 'Epistemic Injustice and Algorithmic Bias in Autonomous Adjudication Systems',
    authors: 'Prof. Katherine Vance-Montague, Dr. Julian Chen, Dr. Amara Okafor',
    abstract: 'We examine the normative implications of machine learning predictors in administrative jurisprudence, proposing a formal framework for procedural due process and counterfactual auditability.',
    downloads: 1420,
    openAccess: true,
  },
  {
    doi: '10.1093/scholarly/2026.03.011',
    volume: 'Vol. 48, Issue 1 (Winter 2026)',
    title: 'Topological Invariants in High-Dimensional Manifold Learning for Genomic Clustering',
    authors: 'Dr. Henrik Lindqvist, Dr. Sofia Rostova',
    abstract: 'A rigorous topological data analysis (TDA) method based on persistent homology to eliminate noise artifacts in single-cell transcriptomic embeddings.',
    downloads: 980,
    openAccess: true,
  },
];

export const PeerReviewedScholarlyJournalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#f7f6f2] text-slate-800 font-serif selection:bg-amber-200 overflow-x-clip">
      <ThemeNavbar slug="scholarly" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Academic Journal Header */}
      <header className=" bg-white/95 backdrop-blur border-b border-slate-200 px-8 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#1a2e3b] flex items-center justify-center text-amber-300 font-bold">
                <BookOpen size={18} />
              </div>
              <div>
                <h1 className="text-base font-bold text-slate-900 tracking-tight">
                  THE SCHOLARLY REVIEW OF COMPUTATIONAL EPISTEMOLOGY
                </h1>
                <p className="text-xs text-slate-500">Peer-Reviewed Quarterly • Open Access Creative Commons CC-BY 4.0</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
              Impact Factor: 14.82
            </span>
          </div>
        </div>
      </header>

      {/* Main Journal Feed */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-3 font-sans shadow-sm">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-bold text-[#1a2e3b]">Current Issue: Volume 48, Number 2</span>
            <span>ISSN: 2489-1029 (Online)</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-slate-900">
            Special Issue: Foundations of Machine Agency, Causal Inference & Scientific Method
          </h2>
        </section>

        {/* Article Cards */}
        <section className="space-y-6">
          {ARTICLES.map((art) => (
            <article
              key={art.doi}
              className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 p-6 space-y-3 shadow-sm transition-all"
            >
              <div className="flex items-center justify-between font-sans text-xs">
                <span className="text-slate-500">{art.volume}</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Open Access
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 hover:text-blue-700 cursor-pointer transition-colors leading-snug">
                {art.title}
              </h3>

              <div className="text-xs text-slate-600 font-sans">{art.authors}</div>

              <p className="text-sm text-slate-700 leading-relaxed font-sans">{art.abstract}</p>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-sans text-slate-500">
                <span className="font-mono">DOI: {art.doi}</span>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-1 text-slate-700 hover:text-blue-700 font-semibold">
                    <Download size={13} /> PDF Download ({art.downloads})
                  </button>
                  <button className="flex items-center gap-1 text-slate-700 hover:text-blue-700 font-semibold">
                    <ExternalLink size={13} /> Full Citation
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="scholarly" />
    </div>
  );
};

export default PeerReviewedScholarlyJournalWebsite;
