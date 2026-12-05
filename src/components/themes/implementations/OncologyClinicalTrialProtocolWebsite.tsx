'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Stethoscope, ShieldCheck, Activity, Users, FileCheck, CheckCircle2 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PatientCohort {
  cohortName: string;
  enrolledCount: number;
  targetCount: number;
  biomarkerTarget: string;
  primaryEndpoint: string;
  responseRate: string;
}

const COHORTS: PatientCohort[] = [
  { cohortName: 'Cohort A (HER2+ Advanced Carcinoma)', enrolledCount: 120, targetCount: 120, biomarkerTarget: 'HER2 Expression > 50%', primaryEndpoint: 'Progression-Free Survival (PFS)', responseRate: '68.4% ORR' },
  { cohortName: 'Cohort B (PD-L1 High Triple Negative)', enrolledCount: 84, targetCount: 100, biomarkerTarget: 'PD-L1 TPS ≥ 50%', primaryEndpoint: 'Overall Survival (OS)', responseRate: '54.2% ORR' },
  { cohortName: 'Cohort C (KRAS G12C Refractory)', enrolledCount: 45, targetCount: 60, biomarkerTarget: 'KRAS G12C Mutation Verified', primaryEndpoint: 'Duration of Response (DoR)', responseRate: '61.0% ORR' },
];

export const OncologyClinicalTrialProtocolWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-teal-600 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="clinical" isStandalone={isStandalone} />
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
              <span className="text-2xl">🧬</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-slate-900">
                  PHASE III ONCOLOGY CLINICAL PROTOCOL (CTP-9024)
                </h1>
                <p className="text-[11px] text-slate-500">Multicenter Double-Blind Randomized Controlled Trial Portal</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-teal-700 bg-teal-50 px-3 py-1 rounded border border-teal-200 font-bold flex items-center gap-1">
              <CheckCircle2 size={13} /> FDA IND Approved • GCP Compliant
            </span>
          </div>
        </div>
      </header>

      {/* Main Clinical Protocol View */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <section className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4">
          <span className="text-teal-700 text-xs font-bold uppercase tracking-wider">Protocol Specification NCT05892401</span>
          <h2 className="text-2xl font-bold text-slate-900">
            Targeted Bispecific Antibody Conjugate vs Standard of Care
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Evaluating the therapeutic efficacy, pharmacokinetics, and tolerability profile of TX-884 across refractory solid tumor cohorts with centralized genomic sequencing.
          </p>
        </section>

        {/* Cohorts Directory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Users size={18} className="text-teal-600" /> Clinical Trial Cohort Stratification ({COHORTS.length})
            </h3>
            <span className="text-slate-500">Centralized blinded electronic data capture (EDC)</span>
          </div>

          <div className="space-y-3">
            {COHORTS.map(c => (
              <div key={c.cohortName} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-teal-700">{c.cohortName}</span>
                  <p className="text-xs text-slate-500">Biomarker: <strong className="text-slate-800">{c.biomarkerTarget}</strong></p>
                  <p className="text-xs text-slate-600">Endpoint: {c.primaryEndpoint}</p>
                </div>

                <div className="text-right">
                  <span className="text-base font-bold text-slate-900 font-mono">{c.enrolledCount} / {c.targetCount} Enrolled</span>
                  <span className="text-emerald-600 block text-xs font-bold">{c.responseRate}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="clinical" footerNote={"Global Clinical Research Organization • ICH-GCP Certified • Theme: Clinical"} />
    </div>
  );
};
