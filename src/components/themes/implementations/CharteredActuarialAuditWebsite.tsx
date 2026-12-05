'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, FileSpreadsheet, ShieldAlert, Award, Calculator, TrendingUp } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AuditEngagement {
  id: string;
  industry: string;
  scope: string;
  actuarialModel: string;
  complianceRating: string;
  assuranceLevel: string;
}

const AUDITS: AuditEngagement[] = [
  {
    id: 'ae1',
    industry: 'Multinational Reinsurance Syndicate',
    scope: 'Catastrophic Risk Solvency II Reserve Stress Test',
    actuarialModel: 'Stochastic Monte Carlo (100,000 runs)',
    complianceRating: 'AAA Certified',
    assuranceLevel: 'Reasonable Assurance (ISAE 3000)',
  },
  {
    id: 'ae2',
    industry: 'Tier-1 Semiconductor Foundry Group',
    scope: 'Supply Chain Disruption & Warranty Provisioning Audit',
    actuarialModel: 'Failure Rate Markov Chain Valuation',
    complianceRating: 'Full GAAP / IFRS Compliance',
    assuranceLevel: 'Statutory Independent Sign-off',
  },
  {
    id: 'ae3',
    industry: 'Global Defined Benefit Pension Trust',
    scope: 'Longevity Risk Swaps & Asset-Liability Matching',
    actuarialModel: 'Continuous-Mortality Investigation (CMI)',
    complianceRating: '104.2% Fully Funded',
    assuranceLevel: 'Actuarial Opinion Letter Issued',
  },
];

export const CharteredActuarialAuditWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedAuditIndex, setSelectedAuditIndex] = useState(0);

  const activeAudit = AUDITS[selectedAuditIndex];

  return (
    <div className="relative min-h-screen bg-[#F7F9FC] text-slate-800 font-sans selection:bg-slate-800 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="professional-services" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 shadow-xs">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-slate-800 text-white flex items-center justify-center font-bold text-xs font-mono">
                CA
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-slate-900">
                  CRANSTON & ACTON CHARTERED AUDIT
                </h1>
                <p className="text-xs text-slate-500">Actuarial Valuation, Statutory Audit & Forensic Risk Assurance</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Institute & Faculty of Actuaries (IFoA) Certified</span>
          </div>
        </div>
      </header>

      {/* Main Audit Briefing */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Banner */}
        <section className="bg-white rounded-2xl p-8 md:p-14 border border-slate-200 shadow-sm space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 text-slate-700 text-xs font-bold">
            <Calculator size={14} /> Independent Statutory Verification
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-slate-900 leading-tight max-w-3xl">
            Mathematical certitude in complex corporate balance sheets.
          </h2>
          <p className="text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed">
            We provide institutional stakeholders, regulators, and audit committees with unbiased mathematical assessments of liabilities, reserve adequacy, and long-tail systemic exposures.
          </p>
        </section>

        {/* Engagements Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileSpreadsheet size={20} className="text-slate-700" /> Statutory Audit Practice Profiles
            </h3>
            <span className="text-xs text-slate-500">Independent audit committee review</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AUDITS.map((audit, idx) => (
              <div
                key={audit.id}
                onClick={() => setSelectedAuditIndex(idx)}
                className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                  selectedAuditIndex === idx
                    ? 'bg-white border-slate-900 shadow-md ring-1 ring-slate-900'
                    : 'bg-white border-slate-200 hover:border-slate-400'
                }`}
              >
                <span className="text-xs font-bold text-slate-500 block uppercase">{audit.industry}</span>
                <h4 className="text-sm font-bold text-slate-900 mt-2 leading-snug">{audit.scope}</h4>
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                  <p><strong>Model:</strong> {audit.actuarialModel}</p>
                  <p><strong>Rating:</strong> <span className="text-emerald-600 font-bold">{audit.complianceRating}</span></p>
                </div>
                <div className="mt-4 pt-2 text-[11px] text-slate-400 font-mono flex items-center justify-between">
                  <span>{audit.assuranceLevel}</span>
                  <CheckCircle2 size={14} className="text-emerald-600" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="professional-services" footerNote={"© 2026 Cranston & Acton Chartered Accountants & Actuaries • Theme: Professional Services"} />
    </div>
  );
};
