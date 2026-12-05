'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, GitFork, Dna, Search, Terminal, Database, Code, CheckCircle } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AlignmentCluster {
  taxon: string;
  accession: string;
  alignment: string;
  distanceToRoot: number;
  conservationScore: number;
}

const MSA_DATA: AlignmentCluster[] = [
  { taxon: 'Homo sapiens (Human)', accession: 'NP_000509.1', alignment: 'MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH', distanceToRoot: 0.00, conservationScore: 99.8 },
  { taxon: 'Pan troglodytes (Chimpanzee)', accession: 'NP_001009144.1', alignment: 'MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH', distanceToRoot: 0.01, conservationScore: 99.6 },
  { taxon: 'Mus musculus (Mouse)', accession: 'NP_032246.2', alignment: 'MVHLTDAEKAAVSGLWGKVNSDEVGGEALGRLLVVYPWTQRYFDSFGDLSSASAIMGNPKVKAHGKKVITAFNDGLNHLDSLKGTFASLSELHCDKLHVDPENFRLLGNMIVIVLGHHLGKEFTPCAQAAFQKVVAGVASALAHKYH', distanceToRoot: 0.12, conservationScore: 88.4 },
  { taxon: 'Gallus gallus (Chicken)', accession: 'NP_001026392.1', alignment: 'MVHWTAEEKQLITGLWGKVNVAECGAEALARLLIVYPWTQRFFASFGNLSSPTAILGNPMVRAHGKKVLTSFGDAVKNLDNIKNTFAQLSELHCDKLHVDPENFRLLGDILIIVLAAHFSKDFTPECQAAWQKLVRVVAHALARKYH', distanceToRoot: 0.38, conservationScore: 74.2 },
];

export const BioinformaticsPhylogenyPipelineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedTaxon, setSelectedTaxon] = useState<AlignmentCluster>(MSA_DATA[0]);
  const [activeWindow, setActiveWindow] = useState<number>(0);

  return (
    <div className="relative min-h-screen bg-[#05090e] text-slate-200 font-mono selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="bioinformatics" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Bar */}
      <header className=" bg-[#09111b] border-b border-emerald-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🧬</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  PHYLO-CLUST BIOINFORMATICS WORKBENCH & CLADOGRAM ENGINE
                </h1>
                <p className="text-[10px] text-slate-400">Multiple Sequence Alignment (MSA) • Muscle5 • Maximum Likelihood Phylogeny</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-emerald-950 text-emerald-400 px-3 py-1 rounded border border-emerald-600/40 font-bold">
              BLAST+ 2.14 / HMMER v3.4 Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Phylogenetic Tree & MSA Container */}
        <section className="bg-[#09121d] border border-emerald-900/40 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-emerald-950 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <GitFork size={15} className="text-emerald-400" /> Hemoglobin Subunit Beta (HBB) Homology Alignment
              </h3>
              <p className="text-[10px] text-slate-400">Amino acid position 1-147 Clustal Omega alignment</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveWindow((prev) => Math.max(0, prev - 20))}
                className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold"
              >
                ◀ Prev 20 AA
              </button>
              <button
                onClick={() => setActiveWindow((prev) => Math.min(100, prev + 20))}
                className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold"
              >
                Next 20 AA ▶
              </button>
            </div>
          </div>

          {/* Multiple Sequence Alignment View */}
          <div className="space-y-3 font-mono">
            {MSA_DATA.map((row) => {
              const slice = row.alignment.slice(activeWindow, activeWindow + 30);
              return (
                <div
                  key={row.taxon}
                  onClick={() => setSelectedTaxon(row)}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    selectedTaxon.taxon === row.taxon
                      ? 'bg-emerald-950/60 border-emerald-500 text-white'
                      : 'bg-[#060c14] border-emerald-950 text-slate-400 hover:border-emerald-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-2">
                    <span className="font-bold text-white">{row.taxon}</span>
                    <span className="text-slate-400">Accession: <strong className="text-emerald-400">{row.accession}</strong></span>
                  </div>

                  <div className="flex gap-1 overflow-x-auto text-xs py-1">
                    {slice.split('').map((char, idx) => {
                      const pos = activeWindow + idx;
                      const isConserved = MSA_DATA.every((r) => r.alignment[pos] === char);
                      return (
                        <span
                          key={idx}
                          className={`w-5 h-6 flex items-center justify-center rounded font-bold ${
                            isConserved
                              ? 'bg-emerald-600 text-slate-950'
                              : 'bg-slate-800 text-slate-300 border border-slate-700'
                          }`}
                        >
                          {char}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tree metrics & Cladogram Summary */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#09121d] border border-emerald-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Phylogenetic Substitution Model</div>
            <div className="text-base font-bold text-emerald-300">WAG + G + I (Gamma Distributed)</div>
            <div className="text-[10px] text-slate-500">Log-Likelihood: -3412.45</div>
          </div>
          <div className="bg-[#09121d] border border-emerald-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Bootstrap Replicates</div>
            <div className="text-base font-bold text-white">1,000 Iterations</div>
            <div className="text-[10px] text-emerald-400">100% Clade Support Confidence</div>
          </div>
          <div className="bg-[#09121d] border border-emerald-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Sequence Divergence Rate</div>
            <div className="text-base font-bold text-teal-300">0.0014 subs / site / Myr</div>
            <div className="text-[10px] text-slate-500">Molecular Clock Calibrated</div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="bioinformatics" />
    </div>
  );
};

export default BioinformaticsPhylogenyPipelineWebsite;
