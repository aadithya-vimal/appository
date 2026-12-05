'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, TrendingUp, TrendingDown, RefreshCw, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface OrderLevel {
  price: string;
  size: string;
  total: string;
}

const ASKS: OrderLevel[] = [
  { price: '5,842.75', size: '14.8', total: '48.2' },
  { price: '5,842.50', size: '28.4', total: '33.4' },
  { price: '5,842.25', size: '5.0', total: '5.0' },
];

const BIDS: OrderLevel[] = [
  { price: '5,842.00', size: '8.2', total: '8.2' },
  { price: '5,841.75', size: '32.1', total: '40.3' },
  { price: '5,841.50', size: '19.5', total: '59.8' },
];

export const HighFrequencyTradingOrderBookWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [spread, setSpread] = useState('0.25');

  return (
    <div className="relative min-h-screen bg-[#05070B] text-slate-200 font-mono selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="trading" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0A0D14] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">⚡</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  APEX L2 DIRECT ORDER BOOK
                </h1>
                <p className="text-[10px] text-slate-500">Low-Latency Match Engine & Level 2 Depth of Market</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-bold bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/30">
              <Activity size={13} className="animate-pulse" /> Colo Feed: 24µs
            </span>
          </div>
        </div>
      </header>

      {/* Main Order Book Studio */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Level 2 Depth Table */}
          <section className="bg-[#0B0E17] rounded-xl p-6 border border-slate-800 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">ES Index Futures (Dec 26)</h3>
              <span className="text-emerald-400 font-bold">Mid: 5,842.125 | Spread: {spread}</span>
            </div>

            {/* Asks (Sell Orders) */}
            <div className="space-y-1">
              <span className="text-[10px] text-rose-400 font-bold uppercase block mb-1">Asks (Sell Depth)</span>
              {ASKS.map(a => (
                <div key={a.price} className="flex justify-between items-center bg-rose-950/20 p-2 rounded text-rose-300">
                  <span className="font-bold">{a.price}</span>
                  <span className="text-slate-400">{a.size} lots</span>
                  <span className="text-slate-500">{a.total} sum</span>
                </div>
              ))}
            </div>

            <div className="py-2 text-center bg-[#0F1422] rounded border border-slate-800 text-white font-bold text-sm">
              --- SPREAD 0.25 (1 TICK) ---
            </div>

            {/* Bids (Buy Orders) */}
            <div className="space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold uppercase block mb-1">Bids (Buy Depth)</span>
              {BIDS.map(b => (
                <div key={b.price} className="flex justify-between items-center bg-emerald-950/20 p-2 rounded text-emerald-300">
                  <span className="font-bold">{b.price}</span>
                  <span className="text-slate-400">{b.size} lots</span>
                  <span className="text-slate-500">{b.total} sum</span>
                </div>
              ))}
            </div>
          </section>

          {/* Rapid Execution Desk */}
          <section className="bg-[#0B0E17] rounded-xl p-6 border border-slate-800 space-y-6">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">One-Click Rapid Execution Desk</h3>
              <p className="text-slate-500 text-[11px]">Direct Market Access (DMA) to CME Globex</p>
            </div>

            <div className={`grid gap-3 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <button className="py-4 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-sm rounded-lg transition-colors flex flex-col items-center justify-center">
                <span>BUY MKT</span>
                <span className="text-[11px] font-normal">@ 5,842.25</span>
              </button>
              <button className="py-4 bg-rose-600 hover:bg-rose-500 text-white font-black text-sm rounded-lg transition-colors flex flex-col items-center justify-center">
                <span>SELL MKT</span>
                <span className="text-[11px] font-normal">@ 5,842.00</span>
              </button>
            </div>

            <div className="p-4 bg-[#0F1422] rounded-lg border border-slate-800 space-y-2 text-slate-400">
              <div className="flex justify-between">
                <span>Session Fill Rate</span>
                <span className="text-white font-bold">100.0%</span>
              </div>
              <div className="flex justify-between">
                <span>Daily PnL</span>
                <span className="text-emerald-400 font-bold">+$14,820.00</span>
              </div>
              <div className="flex justify-between">
                <span>Total Contracts Traded</span>
                <span className="text-white font-bold">482 Lots</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="trading" footerNote={"Apex High Frequency Trading Matching Core • Theme: Trading"} />
    </div>
  );
};
