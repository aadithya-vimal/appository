'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BarChart3, TrendingUp, PieChart, Layers, Download, Filter, Calendar } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MetricKpi {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  category: string;
}

const KPIS: MetricKpi[] = [
  { title: 'Annual Recurring Revenue (ARR)', value: '$124.8M', change: '+28.4% YoY', trend: 'up', category: 'Financials' },
  { title: 'Net Revenue Retention (NRR)', value: '128.6%', change: '+340 bps', trend: 'up', category: 'Customer Health' },
  { title: 'Customer Acquisition Cost (CAC)', value: '$4,280', change: '-12.1% (Optimized)', trend: 'up', category: 'Sales Efficiency' },
  { title: 'Gross Profit Margin', value: '81.4%', change: '+120 bps', trend: 'up', category: 'Profitability' },
];

export const ExecutiveBiAnalyticsHubWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedCohort, setSelectedCohort] = useState<string>('Enterprise');

  return (
    <div className="relative min-h-screen bg-[#0F121A] text-slate-100 font-sans selection:bg-indigo-600 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="business-intelligence" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#141824]/90 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-400 font-semibold text-xs border border-indigo-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  VANTAGE BI EXECUTIVE PLATFORM
                </h1>
                <p className="text-[11px] text-slate-400">Holistic Business Intelligence & Predictive Growth Analytics</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
              <Calendar size={13} className="text-indigo-400" />
              <span>FY 2026 Q3 YTD</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main BI Workspace */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* KPI Scorecards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KPIS.map(kpi => (
            <div key={kpi.title} className="bg-[#141824] p-5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{kpi.category}</span>
              <p className="text-2xl font-bold font-mono text-white tracking-tight">{kpi.value}</p>
              <div className="flex items-center justify-between text-[11px] pt-1">
                <span className="text-slate-400 truncate max-w-[120px]">{kpi.title}</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                  <TrendingUp size={12} /> {kpi.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Cohort Breakdown Section */}
        <section className="bg-[#141824] rounded-2xl p-8 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-indigo-400 font-bold text-xs uppercase tracking-wider">Cohort Segmentation Analysis</span>
              <h2 className="text-xl font-bold text-white tracking-tight mt-1">
                LTV / CAC Expansion Trajectory ({selectedCohort})
              </h2>
            </div>
            <div className="flex gap-2">
              {['Enterprise', 'Mid-Market', 'Growth Tier'].map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedCohort(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    selectedCohort === c
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-300">
            <div className="bg-[#181E2E] p-5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-slate-400 font-bold">Payback Period</span>
              <p className="text-2xl font-bold font-mono text-white">8.4 Months</p>
              <p className="text-slate-400 text-xs">Accelerating 2.1 months faster than historical industry averages.</p>
            </div>
            <div className="bg-[#181E2E] p-5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-slate-400 font-bold">Expansion ARR Ratio</span>
              <p className="text-2xl font-bold font-mono text-emerald-400">44.8%</p>
              <p className="text-slate-400 text-xs">Organic seat and module upgrades within existing install base.</p>
            </div>
            <div className="bg-[#181E2E] p-5 rounded-xl border border-slate-800 space-y-2">
              <span className="text-slate-400 font-bold">Rule of 40 Score</span>
              <p className="text-2xl font-bold font-mono text-indigo-400">62.4%</p>
              <p className="text-slate-400 text-xs">Top decile SaaS efficiency score (28.4% Growth + 34.0% FCF Margin).</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="business-intelligence" footerNote={"Vantage Business Intelligence Systems • Theme: Business Intelligence"} />
    </div>
  );
};
