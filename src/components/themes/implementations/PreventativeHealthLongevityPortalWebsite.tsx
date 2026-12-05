'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, HeartPulse, Activity, Sparkles, Droplet, Sun, Moon, ShieldCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BiomarkerMetric {
  name: string;
  category: string;
  score: string;
  optimalRange: string;
  status: 'Optimal' | 'Good' | 'Needs Attention';
}

const BIOMARKERS: BiomarkerMetric[] = [
  { name: 'ApoB Lipoprotein Particle Count', category: 'Cardiovascular', score: '62 mg/dL', optimalRange: '< 70 mg/dL', status: 'Optimal' },
  { name: 'Fasting Insulin & HOMA-IR', category: 'Metabolic', score: '3.8 µIU/mL', optimalRange: '< 5.0 µIU/mL', status: 'Optimal' },
  { name: 'High-Sensitivity hs-CRP', category: 'Systemic Inflammation', score: '0.4 mg/L', optimalRange: '< 0.5 mg/L', status: 'Optimal' },
  { name: 'VO2 Max Fitness Capacity', category: 'Cardiorespiratory', score: '54.2 mL/kg/min', optimalRange: 'Top 5% Age-Graded', status: 'Optimal' },
];

export const PreventativeHealthLongevityPortalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#F8FAF9] text-slate-900 font-sans selection:bg-emerald-600 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="healthcare" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/95 backdrop-blur-md border-b border-emerald-100 px-6 py-4 shadow-xs">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🌱</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-emerald-950">
                  AEVUM LONGEVITY MEDICINE
                </h1>
                <p className="text-[11px] text-emerald-600 font-medium">Preventative Epigenetic & Biomarker Optimization</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full font-bold text-xs">
              Biological Age: -6.4 Years vs Chronological
            </span>
          </div>
        </div>
      </header>

      {/* Main Health Space */}
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Longevity Score Overview */}
        <section className="bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 rounded-3xl p-8 text-white shadow-lg space-y-4">
          <span className="text-emerald-200 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
            <Sparkles size={13} /> Composite Healthspan Index
          </span>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight">96 / 100 Optimal Healthspan</h2>
              <p className="text-emerald-100 text-xs mt-1 max-w-md">
                Metabolic flexibility, arterial compliance, and cellular autophagy metrics are operating at peak longevity parameters.
              </p>
            </div>
          </div>
        </section>

        {/* Biomarkers Table */}
        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4 shadow-xs">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">Key Preventative Longevity Biomarkers</h3>
            <span className="text-xs text-slate-500">Quarterly venous blood panel</span>
          </div>

          <div className="space-y-3">
            {BIOMARKERS.map(b => (
              <div key={b.name} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-emerald-700">{b.category}</span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">{b.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Optimal Range: {b.optimalRange}</p>
                </div>

                <div className="text-right">
                  <span className="text-base font-bold font-mono text-slate-900">{b.score}</span>
                  <span className="text-emerald-600 text-xs font-bold block">{b.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="healthcare" footerNote={"Aevum Longevity Institute • Evidence-Based Preventative Care • Theme: Healthcare"} />
    </div>
  );
};
