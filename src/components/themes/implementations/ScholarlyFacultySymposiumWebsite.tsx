'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, GraduationCap, Award, Calendar, Users, FileText, Landmark, Search } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AcademicFellowship {
  chairName: string;
  endowmentName: string;
  fellow: string;
  department: string;
  monographTitle: string;
  tenureYear: number;
}

const FELLOWSHIPS: AcademicFellowship[] = [
  { chairName: 'Regius Professor of Classical Epigraphy', endowmentName: 'The Sterling-Wharton Foundation', fellow: 'Dr. Alistair Sterling, FBA', department: 'Faculty of Classics & Ancient Near East', monographTitle: 'Epigraphic Evidence for Hellenistic Civic Decrees (323–146 BCE)', tenureYear: 2012 },
  { chairName: 'Lucas Chair of Theoretical Linguistics', endowmentName: 'The Pembroke Endowment', fellow: 'Prof. Vivienne C. Montgomery', department: 'Division of Humanities & Cognitive Grammar', monographTitle: 'Syntactic Minimalist Invariance Across Cross-Linguistic Corpora', tenureYear: 2018 },
  { chairName: 'Cavendish Chair of Moral Philosophy', endowmentName: 'The Chancellor’s Trust', fellow: 'Dr. Raymond Beauchamp, FRSL', department: 'Department of Philosophy & Jurisprudence', monographTitle: 'Deontic Constraints in Computational Decision Ethics', tenureYear: 2015 },
];

export const ScholarlyFacultySymposiumWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeTab, setActiveTab] = useState<'Chairs' | 'Symposia' | 'Proceedings'>('Chairs');

  return (
    <div className="relative min-h-screen bg-[#100c08] text-[#e8ded1] font-serif selection:bg-[#782323] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="academic-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Latin Motto Banner */}
      <div className="bg-[#241712] border-b border-[#3d271e] text-[#b89f88] text-[11px] px-6 py-2 tracking-widest uppercase text-center font-sans">
        Universitas Oxoniensis • Vox Clamantis In Deserto • Veritate Et Virtute • Anno Domini MDCCLXXXIV
      </div>

      {/* Top Academic Header */}
      <header className=" bg-[#160f0a]/95 backdrop-blur border-b border-[#3d271e] px-8 py-5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#241712] hover:bg-[#34221a] text-[#d4af37] text-xs font-sans font-semibold border border-[#523528] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#782323] border border-[#d4af37]/60 flex items-center justify-center text-[#d4af37] shadow-lg shadow-black/60">
                <Landmark size={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-[#f5ede2]">
                  THE SENATE OF SENIOR SCHOLARS & FELLOWS
                </h1>
                <p className="text-xs text-[#a68c78] font-sans">Collegiate Symposium of Endowed Professorships & Humanities Monograph Series</p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 text-xs font-sans">
            <span className="bg-[#241712] text-[#d4af37] px-3.5 py-1.5 rounded border border-[#d4af37]/30 font-semibold flex items-center gap-1.5">
              <Award size={13} /> 142nd Annual Convocation
            </span>
          </div>
        </div>
      </header>

      {/* Main Classical Layout */}
      <main className="max-w-6xl mx-auto px-8 py-10 space-y-10">
        {/* Heraldic Welcome Banner */}
        <section className="bg-gradient-to-r from-[#1c120c] via-[#24160e] to-[#170e08] border border-[#4a2e22] rounded-xl p-8 space-y-4 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-[11px] font-sans uppercase tracking-widest text-[#d4af37] bg-[#782323]/40 px-3 py-1 rounded-full border border-[#d4af37]/40 inline-block">
              Faculty Senate Digest • Michaelmas Term 2026
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#f5ede2] leading-tight">
              Advancing the Frontiers of Humanistic Inquiry, Philology & Critical Philosophy
            </h2>
            <p className="text-sm text-[#c4b5a4] leading-relaxed font-sans">
              Founded under royal charter, the Senior Scholars Senate convenes endowed chairholders and international visiting fellows to deliberate on scholarly monographs, tenure candidacies, and cross-disciplinary colloquia.
            </p>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="flex items-center gap-4 border-b border-[#3d271e] pb-3 text-sm font-sans font-semibold">
          {(['Chairs', 'Symposia', 'Proceedings'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-t-lg transition-colors ${
                activeTab === tab
                  ? 'bg-[#241712] text-[#d4af37] border-t-2 border-[#d4af37]'
                  : 'text-[#8f7967] hover:text-[#e8ded1]'
              }`}
            >
              {tab === 'Chairs' ? 'Endowed Chairs & Fellowships' : tab === 'Symposia' ? 'Colloquia & Keynotes' : 'Senate Monograph Series'}
            </button>
          ))}
        </div>

        {/* Endowed Chairs Grid */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {FELLOWSHIPS.map((f) => (
              <div
                key={f.chairName}
                className="bg-[#18110c] border border-[#3d271e] hover:border-[#d4af37]/50 p-6 rounded-xl space-y-3 transition-colors shadow-md"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#2b1b14] pb-3">
                  <div>
                    <h3 className="text-base font-bold text-[#f5ede2]">{f.chairName}</h3>
                    <div className="text-xs text-[#d4af37] font-sans mt-0.5">Endowed by {f.endowmentName}</div>
                  </div>
                  <div className="text-xs text-[#a68c78] font-sans">
                    Tenured Fellow: <strong className="text-[#f5ede2]">{f.fellow}</strong> (Tenure {f.tenureYear})
                  </div>
                </div>

                <div className="space-y-1 font-sans text-xs">
                  <div className="text-[#8f7967]">{f.department}</div>
                  <div className="text-sm font-serif italic text-[#e0cfbd] pt-1">
                    Major Treatise: &ldquo;{f.monographTitle}&rdquo;
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-sans text-[#a68c78] border-t border-[#2b1b14]">
                  <span>Archived at Cambridge University Press & Senate Library</span>
                  <span className="text-[#d4af37] hover:underline cursor-pointer">View Dossier & PDF Treatise ➔</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="academic-2" />
    </div>
  );
};

export default ScholarlyFacultySymposiumWebsite;
