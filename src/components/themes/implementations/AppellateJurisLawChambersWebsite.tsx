'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Scale, BookOpen, ShieldAlert, FileText, CheckCircle, Award } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PrecedentCase {
  id: string;
  citation: string;
  court: string;
  topic: string;
  holding: string;
  advocate: string;
}

const PRECEDENTS: PrecedentCase[] = [
  {
    id: 'pc1',
    citation: 'Vanguard Corp v. Sovereign Energy Authority [2025] UKSC 44',
    court: 'Supreme Court of the United Kingdom',
    topic: 'International Cross-Border Arbitration & Sovereign Immunity',
    holding: 'Unanimous judgment affirming commercial waiver in bilateral investment treaty disputes.',
    advocate: 'Sir Alistair Sterling KC',
  },
  {
    id: 'pc2',
    citation: 'Aethel Telecom v. Federal Communications Commission [2024] USCA 812',
    court: 'United States Court of Appeals for the D.C. Circuit',
    topic: 'Administrative Law & Spectrum Spectrum Allocation',
    holding: 'Vacated arbitrary agency ruling, establishing strict evidentiary guidelines for technical rulemaking.',
    advocate: 'Eleanor Vance, Senior Counsel',
  },
  {
    id: 'pc3',
    citation: 'In re BioGenetics Therapeutics Patent Litigation [2024] EUECJ C-219',
    court: 'Court of Justice of the European Union',
    topic: 'CRISPR Gene Editing Intellectual Property Boundaries',
    holding: 'Clarified patentable subject matter in cellular gene therapy vector platforms.',
    advocate: 'Dr. Henrik Lindqvist, Barrister',
  },
];

export const AppellateJurisLawChambersWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);

  const activeCase = PRECEDENTS[selectedCaseIndex];

  return (
    <div className="relative min-h-screen bg-[#111317] text-stone-200 font-serif selection:bg-[#B8860B] selection:text-black overflow-x-clip">
      <ThemeNavbar slug="legal" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#16191F]/95 backdrop-blur-md border-b border-stone-800 px-6 py-4 font-sans">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-amber-400 font-semibold text-xs border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <Scale size={24} className="text-amber-500" />
              <div>
                <h1 className="text-base font-bold tracking-tight text-white font-serif">
                  STERLING & VANCE BARRISTERS' CHAMBERS
                </h1>
                <p className="text-[11px] text-stone-400">High Court Appellate Advocacy & Commercial Dispute Arbitration</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-stone-400">
            <span>Lincoln's Inn • The Temple • London WC2</span>
          </div>
        </div>
      </header>

      {/* Main Law Chambers Content */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Chambers Hero */}
        <section className="bg-gradient-to-br from-[#1A1E26] via-[#14171E] to-[#121419] rounded-2xl p-8 md:p-14 border border-stone-800 shadow-2xl space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-950/60 text-amber-400 text-xs font-sans font-bold border border-amber-500/30">
            <Award size={14} /> Leading King's Counsel & Appellate Silks
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-white leading-tight max-w-3xl">
            Intellectual rigor before supreme jurisdictions.
          </h2>
          <p className="text-sm md:text-base text-stone-400 max-w-2xl font-sans leading-relaxed">
            Our barristers specialize in groundbreaking constitutional precedents, complex commercial chancery disputes, and international investment treaty arbitrations.
          </p>
        </section>

        {/* Precedents Grid */}
        <section className="space-y-6 font-sans">
          <div className="flex items-center justify-between border-b border-stone-800 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 font-serif">
              <BookOpen size={20} className="text-amber-500" /> Landmark Precedents & Reported Cases
            </h3>
            <span className="text-xs text-stone-400">Published Law Reports Series</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRECEDENTS.map((p, idx) => (
              <div
                key={p.id}
                onClick={() => setSelectedCaseIndex(idx)}
                className={`p-6 rounded-xl border cursor-pointer transition-all ${
                  selectedCaseIndex === idx
                    ? 'bg-[#1D222C] border-amber-500/80 shadow-lg shadow-amber-500/10'
                    : 'bg-[#151820] border-stone-800 hover:border-stone-700'
                }`}
              >
                <span className="text-xs font-bold text-amber-400 block">{p.court}</span>
                <h4 className="text-sm font-serif font-bold text-white mt-2 leading-snug">{p.citation}</h4>
                <p className="text-xs text-stone-400 mt-2 line-clamp-2">{p.holding}</p>
                <div className="mt-4 pt-3 border-t border-stone-800 text-[11px] text-stone-500 flex justify-between items-center">
                  <span>Advocate: {p.advocate}</span>
                  <FileText size={14} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="legal" footerNote={"© 2026 Sterling & Vance Chambers • Regulated by the Bar Standards Board • Theme: Legal"} />
    </div>
  );
};
