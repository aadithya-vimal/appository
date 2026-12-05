'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Search, UploadCloud, FileText, CheckCircle, Clock, Tag } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PreprintItem {
  id: string;
  category: string;
  title: string;
  authors: string;
  submittedDate: string;
  version: string;
  downloads: number;
}

const PREPRINTS: PreprintItem[] = [
  { id: 'arXiv:2609.09412', category: 'quant-ph (Quantum Physics)', title: 'Fault-Tolerant Magic State Distillation with Sub-Threshold Surface Codes on Neutral Atoms', authors: 'E. Vance, K. Thorne, S. Lindqvist', submittedDate: '3 Sep 2026', version: 'v2', downloads: 842 },
  { id: 'arXiv:2609.08819', category: 'cs.AI (Artificial Intelligence)', title: 'Exact Latent Representation Steering via High-Rank Orthogonal Activation Subspaces', authors: 'M. Holloway, A. Chen, R. Beauchamp', submittedDate: '2 Sep 2026', version: 'v1', downloads: 1250 },
  { id: 'arXiv:2609.07401', category: 'q-bio.BM (Biomolecules)', title: 'De Novo Allosteric Kinase Inhibitor Generation via Equivariant Diffusion Flow Matching', authors: 'T. Takahashi, J. Kowalski, H. Rostova', submittedDate: '1 Sep 2026', version: 'v3', downloads: 610 },
];

export const OpenAccessPreprintPublishingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = PREPRINTS.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-[#fbfbfd] text-slate-800 font-sans selection:bg-red-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="scientific-publishing" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className=" bg-[#8b0000] text-white px-6 py-3 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/20 hover:bg-black/30 text-white font-semibold transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="font-serif font-bold text-lg">arXiv.org</span>
              <span className="text-[11px] text-red-200">Open Access Scientific E-Print Archive</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-3 py-1.5 rounded bg-white text-[#8b0000] font-bold flex items-center gap-1.5 shadow-sm hover:bg-red-50 transition-colors">
              <UploadCloud size={14} /> Submit Manuscript
            </button>
          </div>
        </div>
      </header>

      {/* Main Search & Feed */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-slate-900">Search 2.4 Million Preprints</h2>
            <p className="text-[11px] text-slate-500">Physics, Mathematics, Computer Science, Quantitative Biology, Quantitative Finance, Statistics</p>
          </div>

          <div className="relative w-full md:w-80">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search title, author, category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#8b0000]"
            />
          </div>
        </div>

        {/* Preprint List */}
        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-5 space-y-2 shadow-sm transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#8b0000] bg-red-50 px-2 py-0.5 rounded border border-red-100">
                    {item.id} [{item.category}]
                  </span>
                  <span className="text-slate-400 font-mono text-[10px]">{item.version}</span>
                </div>
                <span className="text-slate-400 text-[11px]">Submitted: {item.submittedDate}</span>
              </div>

              <h3 className="text-sm font-bold text-slate-900 hover:text-[#8b0000] cursor-pointer transition-colors">
                {item.title}
              </h3>

              <div className="text-slate-600 text-[11px]">Authors: {item.authors}</div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <div className="flex items-center gap-3">
                  <span className="text-[#8b0000] font-semibold hover:underline cursor-pointer">Download PDF</span>
                  <span>•</span>
                  <span className="text-slate-600 hover:underline cursor-pointer">View TeX Source</span>
                </div>
                <span>{item.downloads} downloads this week</span>
              </div>
            </div>
          ))}
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="scientific-publishing" />
    </div>
  );
};

export default OpenAccessPreprintPublishingWebsite;
