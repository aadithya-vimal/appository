'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Globe, TrendingUp, TrendingDown, DollarSign, BarChart3, Layers, ShieldCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MacroIndicator {
  region: string;
  gdpGrowth: string;
  cpiInflation: string;
  centralBankRate: string;
  unemployment: string;
  currencyTrend: string;
}

const INDICATORS: MacroIndicator[] = [
  { region: 'United States (Federal Reserve)', gdpGrowth: '+2.8%', cpiInflation: '2.4%', centralBankRate: '4.75%', unemployment: '4.1%', currencyTrend: 'USD Strong' },
  { region: 'Eurozone (European Central Bank)', gdpGrowth: '+1.2%', cpiInflation: '2.1%', centralBankRate: '3.25%', unemployment: '6.4%', currencyTrend: 'EUR Stable' },
  { region: 'Japan (Bank of Japan)', gdpGrowth: '+1.5%', cpiInflation: '2.8%', centralBankRate: '0.25%', unemployment: '2.5%', currencyTrend: 'JPY Rebounding' },
  { region: 'United Kingdom (Bank of England)', gdpGrowth: '+1.4%', cpiInflation: '2.2%', centralBankRate: '5.00%', unemployment: '4.0%', currencyTrend: 'GBP Resilient' },
];

export const MacroEconomicGlobalIndicatorForecastWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#0E121B] text-slate-200 font-sans selection:bg-blue-600 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="economic" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#131824] border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 font-semibold text-xs border border-blue-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌐</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  GLOBAL MACROECONOMIC FORECAST OBSERVATORY
                </h1>
                <p className="text-[11px] text-slate-400">Central Bank Rate Paths, Sovereign Bond Yields & Inflation Nowcasting</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-blue-400 bg-blue-950/60 px-3 py-1 rounded border border-blue-500/30 font-bold font-mono">
              OECD Global GDP Nowcast: +3.1%
            </span>
          </div>
        </div>
      </header>

      {/* Main Macroeconomic Grid */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <section className="bg-[#141A27] rounded-2xl p-8 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase text-blue-400 bg-blue-950/80 px-3 py-1 rounded border border-blue-500/30">
                G10 Sovereign Monetary Policy Matrix
              </span>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Global Disinflation & Rate Easing Cycle
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Quantitative tracking of global supply-chain price normalization, labor market equilibrium, and terminal interest rate expectations.
              </p>
            </div>
          </div>
        </section>

        {/* Region Indicators Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BarChart3 size={18} className="text-blue-400" /> Key Sovereign Economy Nowcasts ({INDICATORS.length})
            </h3>
            <span className="text-slate-500">Updated with latest ministry statistical releases</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INDICATORS.map(ind => (
              <div key={ind.region} className="bg-[#141A27] p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-white text-base">{ind.region}</h4>
                  <span className="font-mono font-bold text-blue-400">{ind.currencyTrend}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-2 border-t border-slate-800">
                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800/80">
                    <span className="text-slate-500 text-[10px] block">REAL GDP</span>
                    <span className="font-bold text-emerald-400">{ind.gdpGrowth}</span>
                  </div>
                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800/80">
                    <span className="text-slate-500 text-[10px] block">CPI YOY</span>
                    <span className="font-bold text-white">{ind.cpiInflation}</span>
                  </div>
                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800/80">
                    <span className="text-slate-500 text-[10px] block">POLICY RATE</span>
                    <span className="font-bold text-blue-400">{ind.centralBankRate}</span>
                  </div>
                  <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800/80">
                    <span className="text-slate-500 text-[10px] block">UNEMPLOYMENT</span>
                    <span className="font-bold text-slate-300">{ind.unemployment}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="economic" footerNote={"© 2026 Global Macroeconomic Forecast Observatory • Theme: Economic"} />
    </div>
  );
};
