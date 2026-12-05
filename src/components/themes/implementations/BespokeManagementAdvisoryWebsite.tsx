'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Briefcase, ChevronRight, BarChart, Target, CheckCircle2, TrendingUp, Layers } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CaseStudy {
  id: string;
  clientSector: string;
  challenge: string;
  outcomeMetric: string;
  framework: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs1',
    clientSector: 'Global Automotive OEM',
    challenge: 'Transition of legacy drivetrain supply chain to modular battery architecture across 12 assembly hubs.',
    outcomeMetric: '€1.4B Annual Cost Optimization',
    framework: 'Value Stream Restructuring Matrix',
  },
  {
    id: 'cs2',
    clientSector: 'Nordic Healthcare Group',
    challenge: 'Post-merger organizational alignment and unified clinical decision support deployment.',
    outcomeMetric: '42% Reduction in Clinical Cycle Time',
    framework: 'Agile Governance Blueprint',
  },
  {
    id: 'cs3',
    clientSector: 'Tier-1 Multinational Retailer',
    challenge: 'Omnichannel inventory forecasting automation replacing legacy siloed ERP systems.',
    outcomeMetric: '99.4% Fulfillment Accuracy',
    framework: 'Demand-Sensing Optimization Model',
  },
];

export const BespokeManagementAdvisoryWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedCaseIndex, setSelectedCaseIndex] = useState(0);

  const activeCase = CASE_STUDIES[selectedCaseIndex];

  return (
    <div className="relative min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-[#002B49] selection:text-white overflow-x-clip">
      <ThemeNavbar slug="consulting" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/95 backdrop-blur-md border-b border-[#E0E0E0] px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-[#ECEFF1] hover:bg-[#CFD8DC] text-[#37474F] font-semibold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#002B49] flex items-center justify-center text-white font-bold text-xs">
                MA
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-[#002B49]">
                  MONTAGUE & ASSOCIATES
                </h1>
                <p className="text-xs text-[#546E7A]">Strategic Management Advisory & Enterprise Value Creation</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#546E7A] font-medium hidden md:inline">London • Zurich • Tokyo</span>
            <button className="px-4 py-2 bg-[#002B49] text-white rounded text-xs font-semibold hover:bg-[#001D33] transition-colors">
              Engage Advisory
            </button>
          </div>
        </div>
      </header>

      {/* Main Advisory Content */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Advisory Hero */}
        <section className="bg-white rounded-2xl p-8 md:p-14 border border-[#E0E0E0] shadow-sm space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#E3F2FD] text-[#0277BD] text-xs font-bold">
            <Target size={14} /> Factual Precision • Uncompromising Rigor
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-[#002B49] leading-tight max-w-3xl">
            Structuring high-stakes transformation for industry incumbents.
          </h2>
          <p className="text-sm md:text-base text-[#455A64] max-w-2xl leading-relaxed">
            We partner exclusively with CEOs, Board Chairs, and private equity sponsors to solve non-linear strategic dilemmas where conventional playbooks fail.
          </p>
        </section>

        {/* Case Studies */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-4">
            <h3 className="text-lg font-bold text-[#002B49] flex items-center gap-2">
              <Briefcase size={20} className="text-[#0277BD]" /> Demonstrated Transformation Impact
            </h3>
            <span className="text-xs text-[#546E7A]">Strictly verified engagement records</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.map((study, idx) => (
              <div
                key={study.id}
                onClick={() => setSelectedCaseIndex(idx)}
                className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                  selectedCaseIndex === idx
                    ? 'bg-white border-[#002B49] shadow-md ring-1 ring-[#002B49]'
                    : 'bg-white border-[#E0E0E0] hover:border-[#B0BEC5]'
                }`}
              >
                <span className="text-xs font-bold uppercase text-[#0277BD]">{study.clientSector}</span>
                <p className="text-xl font-bold text-[#002B49] mt-3 tracking-tight">{study.outcomeMetric}</p>
                <p className="text-xs text-[#455A64] mt-2 line-clamp-2 leading-relaxed">{study.challenge}</p>
                <div className="mt-4 pt-3 border-t border-[#ECEFF1] text-[11px] font-semibold text-[#546E7A] flex items-center justify-between">
                  <span>Framework: {study.framework}</span>
                  <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="consulting" footerNote={"© 2026 Montague & Associates Strategy Group • Theme: Consulting"} />
    </div>
  );
};
