'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookMarked, Search, Scroll, ShieldCheck, ZoomIn, Eye, Sparkles, Sliders } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RareManuscript {
  catalogNo: string;
  title: string;
  originDate: string;
  provenance: string;
  scriptType: string;
  condition: string;
  deweyDecimal: string;
}

const MANUSCRIPTS: RareManuscript[] = [
  { catalogNo: 'MS-LAT-0428', title: 'Codex Aureus of St. Emmeram (Gospel Evangeliary)', originDate: 'c. 870 CE (Carolingian)', provenance: 'Abbey of Saint-Denis, Royal Treasury', scriptType: 'Carolingian Minuscule with Gold Leaf', condition: 'Preserved in Vault 03 (45% RH)', deweyDecimal: '226.048' },
  { catalogNo: 'MS-GRK-0199', title: 'Ptolemy’s Cosmographia & Astronomical Treatises', originDate: 'c. 1300 CE (Byzantine)', provenance: 'Monastery of St. John, Patmos', scriptType: 'Byzantine Greek Cursive & Diagrammatic', condition: 'Digital Ultra-HD Scan Tier I', deweyDecimal: '520.938' },
  { catalogNo: 'MS-ARB-0884', title: 'Ibn Sina (Avicenna) The Canon of Medicine (Al-Qanun)', originDate: 'c. 1025 CE (Persian Golden Age)', provenance: 'Isfahan Academy of Sciences', scriptType: 'Naskh Calligraphy on Parchment', condition: 'Special Preservation Permit Required', deweyDecimal: '610.953' },
];

export const BibliothecaManuscriptArchiveWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedManuscript, setSelectedManuscript] = useState<RareManuscript>(MANUSCRIPTS[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = MANUSCRIPTS.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.catalogNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.scriptType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-[#120f0d] text-[#e6d8c8] font-serif selection:bg-[#8b5a2b] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="library" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Archival Climate Banner */}
      <div className="bg-[#1e1814] border-b border-[#362a22] text-[#ad9882] text-[11px] px-6 py-2 flex items-center justify-between font-sans">
        <div className="flex items-center gap-4">
          <span>Bibliotheca Antiqua • Rare Book & Special Collections Vault</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline text-[#d4af37]">Climate Sensor: 18.2°C • 45.0% Relative Humidity</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hover:underline cursor-pointer">Reader Permit Request</span>
          <span>•</span>
          <span className="hover:underline cursor-pointer">Microfiche Scan Index</span>
        </div>
      </div>

      {/* Header */}
      <header className=" bg-[#171310]/95 backdrop-blur border-b border-[#362a22] px-8 py-5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#241c17] hover:bg-[#342720] text-[#d4af37] text-xs font-sans font-semibold border border-[#4d3a2e] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#8b5a2b] flex items-center justify-center text-[#f7ecd9] shadow-md shadow-black/50">
                <BookMarked size={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-[#f7ecd9]">
                  BIBLIOTHECA RARA & ILLUMINATED ARCHIVES
                </h1>
                <p className="text-xs text-[#a38f7b] font-sans">Manuscript Preservation Registry, Incunabula & Codex Repositories</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 font-sans text-xs">
            <span className="bg-[#241c17] text-[#d4af37] px-3 py-1.5 rounded border border-[#d4af37]/30 flex items-center gap-1.5">
              <Scroll size={13} /> 128,000 Rare Folios Digitized
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        {/* Search & Vault Filter */}
        <section className="bg-[#1c1612] border border-[#3d2e24] rounded-xl p-6 space-y-4 shadow-lg">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#f7ecd9]">Library Catalogue Search & Codex Inscriptions</h2>
              <p className="text-xs text-[#a38f7b] font-sans">Search by illuminated title, provenance monastery, or paleographical script</p>
            </div>

            <div className="relative font-sans">
              <Search size={14} className="absolute left-3 top-2.5 text-[#a38f7b]" />
              <input
                type="text"
                placeholder="Search manuscripts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-[#120f0d] border border-[#4a392c] rounded-lg pl-8 pr-4 py-1.5 text-xs text-[#f7ecd9] placeholder-[#8a7664] focus:outline-none focus:border-[#d4af37]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.catalogNo}
                onClick={() => setSelectedManuscript(item)}
                className={`p-5 rounded-xl border transition-all cursor-pointer ${
                  selectedManuscript.catalogNo === item.catalogNo
                    ? 'bg-[#291f19] border-[#d4af37] shadow-md shadow-black/40'
                    : 'bg-[#16120e] border-[#362920] hover:border-[#574234]'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-[#362920] pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#d4af37] bg-[#1a140f] px-2.5 py-0.5 rounded border border-[#4d3a2e]">
                      {item.catalogNo}
                    </span>
                    <span className="text-xs font-sans text-[#a38f7b] font-medium">Dewey: {item.deweyDecimal}</span>
                  </div>
                  <span className="text-xs font-sans text-[#d4af37]">{item.originDate}</span>
                </div>

                <h3 className="text-base font-bold text-[#f7ecd9] mt-3">{item.title}</h3>
                <p className="text-xs text-[#c4b19d] font-sans mt-1">Script: {item.scriptType}</p>

                <div className="flex items-center justify-between text-xs font-sans text-[#8f7966] pt-3 mt-3 border-t border-[#362920]">
                  <span>Provenance: {item.provenance}</span>
                  <span className="text-[#d4af37] font-semibold">{item.condition}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="library" />
    </div>
  );
};

export default BibliothecaManuscriptArchiveWebsite;
