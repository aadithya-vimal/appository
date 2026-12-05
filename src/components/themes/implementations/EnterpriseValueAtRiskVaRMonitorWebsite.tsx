'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, ShieldAlert, Activity, AlertTriangle, CheckCircle2, TrendingDown, Gauge } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RiskMetric {
  title: string;
  value: string;
  limit: string;
  status: 'Normal' | 'Warning' | 'Breached';
}

const METRICS: RiskMetric[] = [
  { title: '1-Day 99% Value-at-Risk (VaR)', value: '$14.2M', limit: '$25.0M Limit', status: 'Normal' },
  { title: 'Expected Shortfall (CVaR 99%)', value: '$21.8M', limit: '$35.0M Limit', status: 'Normal' },
  { title: 'FX Delta Exposure (EUR / JPY)', value: '$180.4M', limit: '$200.0M Limit', status: 'Warning' },
  { title: 'Counterparty Credit Margin Buffer', value: '142.8%', limit: '120.0% Min', status: 'Normal' },
];

export const EnterpriseValueAtRiskVaRMonitorWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#070A0F] text-slate-200 font-mono selection:bg-rose-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="risk-management" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0C1018] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-rose-400 font-bold border border-rose-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🛡️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  RISKGUARD ENTERPRISE VAR & STRESS SUITE
                </h1>
                <p className="text-[10px] text-slate-500">Basel III / IV Capital Adequacy & Real-Time Portfolio Stress Testing</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/30 font-bold flex items-center gap-1">
              <CheckCircle2 size={13} /> Capital Ratio: 16.8% (Tier 1)
            </span>
          </div>
        </div>
      </header>

      {/* Main Risk Control Dashboard */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Risk Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map(m => (
            <div key={m.title} className="bg-[#0C111B] p-5 rounded-xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-400 truncate max-w-[140px]">{m.title}</span>
                <span
                  className={`px-1.5 py-0.5 rounded font-bold ${
                    m.status === 'Normal'
                      ? 'bg-emerald-950 text-emerald-400'
                      : m.status === 'Warning'
                      ? 'bg-amber-950 text-amber-400'
                      : 'bg-rose-950 text-rose-400'
                  }`}
                >
                  {m.status}
                </span>
              </div>
              <p className="text-2xl font-bold font-mono text-white tracking-tight">{m.value}</p>
              <p className="text-slate-500 text-[11px] pt-1 border-t border-slate-800">{m.limit}</p>
            </div>
          ))}
        </div>

        {/* Historical Shock Scenarios */}
        <section className="bg-[#0C111B] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert size={16} className="text-rose-400" /> Historical Macro Stress Simulations
            </h3>
            <span className="text-slate-500">Simulated portfolio drawdown under tail events</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#101724] p-4 rounded border border-slate-800 space-y-1">
              <span className="text-slate-400 font-bold">2008 Lehman Liquidity Crunch</span>
              <p className="text-lg font-bold text-rose-400 font-mono">-$38.4M (-2.8%)</p>
              <span className="text-slate-500 text-[11px]">All margin covenants fully met</span>
            </div>
            <div className="bg-[#101724] p-4 rounded border border-slate-800 space-y-1">
              <span className="text-slate-400 font-bold">2020 Pandemic Volatility Spike</span>
              <p className="text-lg font-bold text-rose-400 font-mono">-$29.1M (-2.1%)</p>
              <span className="text-slate-500 text-[11px]">Dynamic gamma hedging active</span>
            </div>
            <div className="bg-[#101724] p-4 rounded border border-slate-800 space-y-1">
              <span className="text-slate-400 font-bold">1970s Stagflation Rate Shock</span>
              <p className="text-lg font-bold text-rose-400 font-mono">-$44.2M (-3.2%)</p>
              <span className="text-slate-500 text-[11px]">TIPS & commodity offsets absorb shock</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="risk-management" footerNote={"RiskGuard Enterprise Risk Management Engine • Theme: Risk Management"} />
    </div>
  );
};
