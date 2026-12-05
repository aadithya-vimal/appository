"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  BookOpen, 
  Search, 
  FileText, 
  Clock, 
  History, 
  Edit3, 
  ExternalLink, 
  Sparkles,
  ChevronRight,
  ShieldCheck
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface WikiProps {
  isStandalone?: boolean;
}

export const CollaborativeEncyclopedicKnowledgeWikiWebsite: React.FC<WikiProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeSection, setActiveSection] = useState("overview");

  const sections = [
    { id: "overview", title: "1. Overview & Theoretical Physics" },
    { id: "architecture", title: "2. Topological Qubit Architecture" },
    { id: "cryogenics", title: "3. Dilution Refrigerator Systems" },
    { id: "references", title: "4. Citations & Peer-Reviewed Literature" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#fcfcfd] text-neutral-900 font-sans antialiased selection:bg-blue-600 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="wiki" isStandalone={isStandalone} />
      <div id="hero">
      {/* Wiki Header */}
      <header className="border-b border-neutral-200 bg-white/90 backdrop-blur px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center text-white font-serif font-black text-base">
            W
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wide uppercase text-neutral-900">
              WIKIPLANCK // THE OPEN QUANTUM ENCYCLOPEDIA
            </h1>
            <p className="text-[10px] text-neutral-500 font-mono">PEER-REVIEWED SCIENTIFIC COMPENDIUM • 84,200 ARTICLES</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono">
          <button className="px-3 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded border border-neutral-300 flex items-center space-x-1">
            <History className="w-3.5 h-3.5" />
            <span>REV #8491</span>
          </button>
          <button className="px-3.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold flex items-center space-x-1">
            <Edit3 className="w-3.5 h-3.5" />
            <span>EDIT ENTRY</span>
          </button>
        </div>
      </header>

      {/* Main Wiki Content */}
      <main className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table of Contents Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="border border-neutral-200 bg-neutral-50 p-4 rounded-xl space-y-3 sticky top-20">
            <h3 className="text-xs font-bold font-mono text-neutral-500 uppercase">Contents</h3>
            <ul className="space-y-1.5 text-xs font-serif">
              {sections.map(s => (
                <li
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`p-2 rounded cursor-pointer transition-colors ${
                    activeSection === s.id ? "bg-blue-100 text-blue-900 font-bold" : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Article Body */}
        <article className="lg:col-span-8 space-y-6">
          <div className="border-b border-neutral-200 pb-4">
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-neutral-900">
              Topological Quantum Computing
            </h2>
            <p className="text-xs font-mono text-neutral-500 mt-1">
              From WikiPlanck, the open quantum encyclopedia • Last modified August 29, 2026 by Dr. Vance
            </p>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-neutral-800 leading-relaxed font-serif">
            <p>
              <strong>Topological quantum computing</strong> is an experimental approach to quantum calculation that exploits two-dimensional quasiparticles termed non-Abelian anyons, whose worldlines braid around one another in (2+1)-dimensional spacetime to form unitary quantum gates.
            </p>

            <div className="p-4 bg-blue-50 border-l-4 border-blue-600 rounded-r-lg text-xs font-sans text-blue-950 space-y-1">
              <div className="font-bold flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>INTRINSIC HARDWARE FAULT TOLERANCE</span>
              </div>
              <p>
                Unlike standard superconducting transmon qubits requiring extensive surface code error correction overhead, topological qubits achieve non-local quantum state preservation through topological invariants.
              </p>
            </div>

            <h3 className="text-xl font-serif font-bold text-neutral-900 pt-4 border-t border-neutral-200">
              Majorana Zero Modes in Semiconductor Nanowires
            </h3>

            <p>
              In topological superconductor heterostructures combining indium antimonide (InSb) nanowires and epitaxial aluminum thin films, zero-energy Majorana bound states emerge at the physical wire extremities under strong longitudinal magnetic Zeeman fields.
            </p>
          </div>
        </article>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="wiki" footerNote={"© 2026 WIKIPLANCK FOUNDATION // CREATIVE COMMONS ATTRIBUTION-SHAREALIKE 4.0 INTERNATIONAL"} />
    </div>
  );
};
