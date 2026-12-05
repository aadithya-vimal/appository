'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, FlaskConical, Award, Globe, Users, FileText, Search } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface Publication {
  id: string;
  title: string;
  journal: string;
  impactFactor: string;
  citations: number;
  authors: string;
  doi: string;
  status: 'Published' | 'Under Peer Review' | 'Preprint';
}

const PUBLICATIONS: Publication[] = [
  {
    id: 'PUB-2026-881',
    title: 'Cryo-EM Structure of the Intact Human SGLT2-MAP17 Complex at 1.9Å Resolution',
    journal: 'Nature Structural & Molecular Biology',
    impactFactor: '18.3',
    citations: 142,
    authors: 'Dr. Evelyn Vance, Dr. Kenji Sato, Prof. Sarah Lindqvist',
    doi: '10.1038/s41594-026-00912-x',
    status: 'Published',
  },
  {
    id: 'PUB-2026-732',
    title: 'Targeted Epigenetic Demethylation Reverses Microglial Senescence in Murine Models',
    journal: 'Cell Stem Cell',
    impactFactor: '23.9',
    citations: 89,
    authors: 'Dr. Marcus Holloway, Dr. Alistair Finch, Dr. Mei-Ling Zhou',
    doi: '10.1016/j.stem.2026.02.014',
    status: 'Published',
  },
  {
    id: 'PUB-2026-904',
    title: 'Phase II Multi-Omic Assessment of Dual-Target CAR-T in Refractory Glioblastoma',
    journal: 'The Lancet Oncology (Under Review)',
    impactFactor: '41.6',
    citations: 14,
    authors: 'Consortium Oncology Working Group',
    doi: '10.1016/S1470-2045-2026-preview',
    status: 'Under Peer Review',
  },
];

const RESEARCH_CLUSTERS = [
  { name: 'Structural Biophysics', labs: 14, grants: '$48.2M', papers: 312, lead: 'Prof. Sarah Lindqvist' },
  { name: 'Neuroimmunology & Regeneration', labs: 19, grants: '$62.5M', papers: 428, lead: 'Dr. Marcus Holloway' },
  { name: 'Computational Epigenomics', labs: 11, grants: '$34.0M', papers: 245, lead: 'Dr. Mei-Ling Zhou' },
  { name: 'Translational Onco-Therapeutics', labs: 22, grants: '$79.8M', papers: 510, lead: 'Dr. Evelyn Vance' },
];

export const ResearchInstituteObservatoryWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPubs = PUBLICATIONS.filter((p) => {
    if (filter !== 'All' && p.status !== filter) return false;
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-[#070b14] text-slate-100 font-sans selection:bg-cyan-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="research" isStandalone={isStandalone} />
      <div id="hero">
      <header className=" bg-[#0c1220]/95 backdrop-blur border-b border-cyan-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-cyan-400 text-xs font-semibold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-900/30">
                <FlaskConical size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  HELMHOLTZ-MAXWELL ADVANCED RESEARCH CONSORTIUM
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-700/40">
                    Est. 1964
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">Interdisciplinary Biomedical & Biophysical Scientific Discovery Initiative</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="hidden md:flex items-center gap-6 text-slate-400">
              <span className="flex items-center gap-1.5"><Globe size={14} className="text-cyan-400" /> 68 Global Affiliates</span>
              <span className="flex items-center gap-1.5"><Users size={14} className="text-blue-400" /> 1,420 Principal Investigators</span>
              <span className="flex items-center gap-1.5"><Award size={14} className="text-emerald-400" /> $224.5M Active Grants</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0e182c] via-[#09101f] to-[#060b14] border border-cyan-500/20 p-8">
          <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              ANNUAL RESEARCH DIRECTIVE 2026-2030
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Pioneering Quantum Biophysics & Next-Generation Molecular Therapeutics
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Consortium laboratories unite computational chemistry, high-resolution structural biology, and translational immunology to decode cellular mechanisms and engineer curative interventions for complex human disease.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs transition-colors flex items-center gap-2 shadow-lg shadow-cyan-900/40">
                <FileText size={14} /> Browse Grant Directory
              </button>
              <button className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors">
                Request Facility Access (Cryo-EM & Supercomputing)
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen size={16} className="text-cyan-400" /> Active Research Divisions & Funding Matrix
            </h3>
            <span className="text-xs text-slate-400 font-mono">Q3 Allocations Verified</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {RESEARCH_CLUSTERS.map((cluster) => (
              <div
                key={cluster.name}
                className="bg-[#0b1322] border border-slate-800 hover:border-cyan-500/40 p-5 rounded-xl space-y-3 transition-all"
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-cyan-400">{cluster.labs} Laboratories</span>
                  <span className="font-semibold text-emerald-400">{cluster.grants}</span>
                </div>
                <h4 className="text-sm font-bold text-white leading-snug">{cluster.name}</h4>
                <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Lead: <strong className="text-slate-200">{cluster.lead}</strong></span>
                  <span className="font-mono text-cyan-300">{cluster.papers} Papers</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#0b1322] border border-slate-800 rounded-xl p-6 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText size={16} className="text-cyan-400" /> Peer-Reviewed Publications & Clinical Preprints
              </h3>
              <p className="text-xs text-slate-400">Indexed cross-consortium scientific manuscripts and open-access datasets</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#070c17] border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center bg-[#070c17] p-1 rounded-lg border border-slate-800 text-xs">
                {['All', 'Published', 'Under Peer Review'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`px-3 py-1 rounded-md transition-colors ${
                      filter === tab
                        ? 'bg-cyan-600 text-slate-950 font-bold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredPubs.map((pub) => (
              <div
                key={pub.id}
                className="bg-[#0e172a] border border-slate-800 hover:border-slate-700 rounded-lg p-4 space-y-3 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                      {pub.id}
                    </span>
                    <span className="text-xs text-cyan-300 font-semibold">{pub.journal}</span>
                    <span className="text-[11px] text-slate-500">IF: {pub.impactFactor}</span>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      pub.status === 'Published'
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800'
                        : 'bg-amber-950/80 text-amber-300 border border-amber-800'
                    }`}
                  >
                    {pub.status}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-white hover:text-cyan-400 cursor-pointer transition-colors">
                  {pub.title}
                </h4>

                <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span>Authors: {pub.authors}</span>
                  <div className="flex items-center gap-4 font-mono text-[11px]">
                    <span>Citations: <strong className="text-slate-200">{pub.citations}</strong></span>
                    <span className="text-cyan-400 hover:underline cursor-pointer">DOI: {pub.doi}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="research" />
    </div>
  );
};

export default ResearchInstituteObservatoryWebsite;
