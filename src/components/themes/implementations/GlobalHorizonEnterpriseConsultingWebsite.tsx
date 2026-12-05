'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Building2, TrendingUp, ShieldCheck, Globe, Users2, ChevronRight, BarChart3 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MetricItem {
  label: string;
  value: string;
  change: string;
}

const METRICS: MetricItem[] = [
  { label: 'Global Assets Advised', value: '$48.2B', change: '+14.6% YoY' },
  { label: 'Cross-Border M&A Volume', value: '184 Deals', change: 'Tier-1 Rated' },
  { label: 'Corporate ESG Score', value: '98.4 / 100', change: 'Top 1% Global' },
  { label: 'Enterprise Retention Rate', value: '99.2%', change: '15-Year Avg' },
];

export const GlobalHorizonEnterpriseConsultingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedPractice, setSelectedPractice] = useState<string>('strategy');

  const practices = {
    strategy: {
      title: 'Global Growth & Capital Markets Strategy',
      desc: 'Advising board directors and executive teams on multi-decade positioning, market entry, and risk mitigation.',
    },
    digital: {
      title: 'Enterprise AI & Modernization Transformation',
      desc: 'Orchestrating legacy architecture migrations into resilient, cloud-native global operating systems.',
    },
    sustainability: {
      title: 'Decarbonization & ESG Governance',
      desc: 'Building verified regulatory frameworks to achieve net-zero operations across international supply chains.',
    },
  };

  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-blue-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="corporate" isStandalone={isStandalone} />
      <div id="hero">
      {/* Corporate Top Navigation */}
      <header className=" bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-4 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs border border-slate-700 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                GH
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  GLOBAL HORIZON PARTNERS
                </h1>
                <p className="text-xs text-slate-400 font-medium">Strategic Management Advisory & Board Governance</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-300 font-medium">
            <span className="hidden md:inline text-slate-400">New York • London • Singapore • Zurich</span>
            <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors">
              Client Portal
            </button>
          </div>
        </div>
      </header>

      {/* Main Corporate Briefing */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Executive Hero */}
        <section className="bg-gradient-to-r from-slate-900 via-slate-850 to-blue-950/40 rounded-2xl p-8 md:p-14 border border-slate-800 shadow-xl space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold border border-blue-500/20">
            <ShieldCheck size={14} /> 2026 Annual Executive Briefing
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-white leading-tight max-w-3xl">
            Strategic clarity for navigating global market complexity.
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl font-normal leading-relaxed">
            We partner with institutional leaders to unlock enduring enterprise value, optimize capital efficiency, and build resilient corporate structures.
          </p>
        </section>

        {/* Key Operational Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {METRICS.map(m => (
            <div key={m.label} className="bg-slate-800/40 p-5 rounded-xl border border-slate-800 space-y-1">
              <p className="text-2xl font-bold text-white tracking-tight">{m.value}</p>
              <p className="text-xs text-slate-400">{m.label}</p>
              <span className="text-[11px] font-semibold text-blue-400 block pt-1">{m.change}</span>
            </div>
          ))}
        </div>

        {/* Practice Areas */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Building2 size={20} className="text-blue-500" /> Advisory Practice Areas
            </h3>
            <div className="flex gap-2">
              {(['strategy', 'digital', 'sustainability'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setSelectedPractice(p)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                    selectedPractice === p
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/30 rounded-2xl p-8 border border-slate-800 space-y-4">
            <h4 className="text-2xl font-semibold text-white">
              {practices[selectedPractice as keyof typeof practices].title}
            </h4>
            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              {practices[selectedPractice as keyof typeof practices].desc}
            </p>
            <div className="pt-2">
              <button className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1">
                View Practice Case Studies <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="corporate" footerNote={"© 2026 Global Horizon Partners LLP • All Rights Reserved • Theme: Corporate"} />
    </div>
  );
};
