'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, Activity, BarChart2, Shield, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TickerData {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
  volatility: string;
  sharpe: string;
}

const TICKERS: TickerData[] = [
  { symbol: 'SPX.Q', name: 'US Equities Core Index', price: '5,842.10', change: '+0.84%', isPositive: true, volatility: '11.2%', sharpe: '2.14' },
  { symbol: 'EUR.USD', name: 'Euro / US Dollar FX', price: '1.0924', change: '-0.18%', isPositive: false, volatility: '6.4%', sharpe: '1.82' },
  { symbol: 'UST.10Y', name: 'US 10-Yr Benchmark Yield', price: '3.824%', change: '-0.042', isPositive: false, volatility: '14.8%', sharpe: '1.45' },
  { symbol: 'XAU.CMD', name: 'Spot Gold Troy Oz', price: '$2,748.50', change: '+1.42%', isPositive: true, volatility: '13.1%', sharpe: '2.38' },
];

export const QuantitativeAssetTerminalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeTicker, setActiveTicker] = useState<string>('SPX.Q');
  const [algoStatus, setAlgoStatus] = useState<'Live Execution' | 'Backtesting' | 'Rebalancing'>('Live Execution');

  const selectedData = TICKERS.find(t => t.symbol === activeTicker) || TICKERS[0];

  return (
    <div className="relative min-h-screen bg-[#07090E] text-slate-200 font-mono selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="financial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Terminal Top Bar */}
      <header className=" bg-[#0C0F17] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">💹</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  ALPHAQUANT EXECUTION TERMINAL
                </h1>
                <p className="text-[10px] text-slate-500">Sub-Millisecond Multi-Asset Quantitative Order Routing</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/30">
              <Activity size={13} className="animate-pulse" /> {algoStatus}
            </span>
          </div>
        </div>
      </header>

      {/* Terminal Grid */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Key Ticker Feed */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {TICKERS.map(t => (
            <div
              key={t.symbol}
              onClick={() => setActiveTicker(t.symbol)}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                activeTicker === t.symbol
                  ? 'bg-[#121722] border-emerald-500 shadow-md shadow-emerald-500/10'
                  : 'bg-[#0E121B] border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-white text-sm">{t.symbol}</span>
                <span
                  className={`font-bold flex items-center gap-0.5 ${
                    t.isPositive ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {t.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {t.change}
                </span>
              </div>
              <p className="text-slate-400 text-[11px] truncate mb-2">{t.name}</p>
              <p className="text-lg font-bold text-white tracking-tight">{t.price}</p>
            </div>
          ))}
        </div>

        {/* Deep Quantitative Analytics Card */}
        <section className="bg-[#0E121B] rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold">Active Instrument Focus</span>
              <h2 className="text-xl font-bold text-white tracking-tight mt-0.5">
                {selectedData.symbol} — {selectedData.name}
              </h2>
            </div>
            <div className="flex gap-4">
              <div className="bg-[#121722] px-3 py-1.5 rounded border border-slate-800">
                <span className="text-[10px] text-slate-500 block">30D HISTORICAL VOL</span>
                <span className="text-amber-400 font-bold">{selectedData.volatility}</span>
              </div>
              <div className="bg-[#121722] px-3 py-1.5 rounded border border-slate-800">
                <span className="text-[10px] text-slate-500 block">ANNUALIZED SHARPE</span>
                <span className="text-emerald-400 font-bold">{selectedData.sharpe}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#121722] p-4 rounded border border-slate-800 space-y-2">
              <span className="text-slate-400 font-bold">Execution Engine</span>
              <p className="text-slate-300">TWAP / VWAP Volume Weighted Algorithmic Slicing active.</p>
              <span className="text-emerald-400 block text-[10px]">Avg Slip: -0.018 bps</span>
            </div>
            <div className="bg-[#121722] p-4 rounded border border-slate-800 space-y-2">
              <span className="text-slate-400 font-bold">Risk Management</span>
              <p className="text-slate-300">Dynamic VaR 99% boundary auto-hedged with index options.</p>
              <span className="text-cyan-400 block text-[10px]">Beta to Market: 0.22</span>
            </div>
            <div className="bg-[#121722] p-4 rounded border border-slate-800 space-y-2">
              <span className="text-slate-400 font-bold">Liquidity Pool</span>
              <p className="text-slate-300">Cross-connected to 14 dark pools and primary ECNs.</p>
              <span className="text-indigo-400 block text-[10px]">Colo latency: 42 microseconds</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="financial" footerNote={"AlphaQuant Capital Technology Group • Real-Time Order Routing • Theme: Financial"} />
    </div>
  );
};
