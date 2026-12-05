'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Radio, Globe, Activity, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FeedInstrument {
  symbol: string;
  exchange: string;
  bid: string;
  ask: string;
  last: string;
  volume: string;
  feedLatency: string;
}

const FEEDS: FeedInstrument[] = [
  { symbol: 'NVDA.OQ', exchange: 'NASDAQ Global Select', bid: '138.22', ask: '138.25', last: '138.24', volume: '48.2M', feedLatency: '1.2ms' },
  { symbol: 'AAPL.OQ', exchange: 'NASDAQ Global Select', bid: '232.38', ask: '232.40', last: '232.39', volume: '32.6M', feedLatency: '0.8ms' },
  { symbol: 'TSLA.OQ', exchange: 'NASDAQ Global Select', bid: '254.10', ask: '254.15', last: '254.12', volume: '29.4M', feedLatency: '1.1ms' },
  { symbol: 'MSFT.OQ', exchange: 'NASDAQ Global Select', bid: '428.05', ask: '428.10', last: '428.08', volume: '18.1M', feedLatency: '0.9ms' },
];

export const RealTimeMarketDataConsensusFeedWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#07090E] text-slate-200 font-mono selection:bg-cyan-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="market-data" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0C0F17] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">📡</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  OMNIFEED CONSOLIDATED MARKET DATA
                </h1>
                <p className="text-[10px] text-slate-500">Securities Information Processor (SIP) Direct Multicast Feeds</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/30 font-bold">
              <Radio size={13} className="animate-pulse" /> SIP Feed Active: Sub-1ms
            </span>
          </div>
        </div>
      </header>

      {/* Main Market Feed Grid */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <section className="bg-[#0C101A] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity size={16} className="text-cyan-400" /> Real-Time BBO (Best Bid / Best Offer) Consolidator
            </h3>
            <span className="text-slate-500">Unicast / Multicast UDP feeds active</span>
          </div>

          <div className="space-y-2">
            {FEEDS.map(f => (
              <div
                key={f.symbol}
                className="bg-[#080B12] p-4 rounded-lg border border-slate-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm">{f.symbol}</h4>
                    <span className="text-slate-500 text-[10px]">[{f.exchange}]</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Bid: <strong className="text-emerald-400">{f.bid}</strong> • Ask: <strong className="text-rose-400">{f.ask}</strong> • Volume: {f.volume}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-base font-bold text-white font-mono">{f.last}</span>
                  <span className="text-slate-500 block text-[10px]">Latency: {f.feedLatency}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="market-data" footerNote={"OmniFeed Market Data Systems • Reg NMS Compliant Direct Feeds • Theme: Market Data"} />
    </div>
  );
};
