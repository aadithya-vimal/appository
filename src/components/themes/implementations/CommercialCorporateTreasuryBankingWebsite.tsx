'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Landmark, Building2, Shield, DollarSign, ArrowRightLeft, CheckCircle2 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TreasuryBalance {
  entity: string;
  jurisdiction: string;
  currency: string;
  overnightLiquidity: string;
  sweepTarget: string;
}

const BALANCES: TreasuryBalance[] = [
  { entity: 'Atlas Global Holdings Corp (Delaware)', jurisdiction: 'US Domestic (Fedwire)', currency: 'USD', overnightLiquidity: '$42,850,000.00', sweepTarget: 'Auto-Sweep 5.15% Repo' },
  { entity: 'Atlas EMEA Treasury B.V. (Amsterdam)', jurisdiction: 'Eurosystem (TARGET2)', currency: 'EUR', overnightLiquidity: '€28,400,000.00', sweepTarget: 'ECB Deposit Facility' },
  { entity: 'Atlas APAC Trading Pte Ltd (Singapore)', jurisdiction: 'Monetary Authority (MEPS+)', currency: 'SGD', overnightLiquidity: 'S$18,900,000.00', sweepTarget: 'Overnight MAS Sweep' },
];

export const CommercialCorporateTreasuryBankingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#0C1017] text-slate-200 font-sans selection:bg-blue-600 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="banking-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#101622] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-blue-400 font-bold border border-blue-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🏛️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  GLOBAL TREASURY & COMMERCIAL BANKING
                </h1>
                <p className="text-[10px] text-slate-500">Corporate Multi-Entity Cash Pooling & Automated Cross-Border Sweeping</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-blue-400 bg-blue-950/60 px-2.5 py-1 rounded border border-blue-500/30 font-bold">
              SWIFT ISO 20022 Direct Rail
            </span>
          </div>
        </div>
      </header>

      {/* Main Treasury View */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="bg-[#111724] rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-500/30">
                TOTAL CONSOLIDATED CASH POOL: $90.15M EQUIV
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Global Corporate Liquidity Ledger
              </h2>
              <p className="text-slate-400 text-xs">
                Automated multi-currency notional pooling with daily cross-jurisdiction sweeping.
              </p>
            </div>
          </div>
        </section>

        {/* Treasury Accounts Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Building2 size={16} className="text-blue-400" /> Operating Legal Entities ({BALANCES.length})
            </h3>
            <span className="text-slate-500">Overnight yield optimization active</span>
          </div>

          <div className="space-y-3">
            {BALANCES.map(b => (
              <div
                key={b.entity}
                className="bg-[#111724] p-5 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-xs font-bold text-white">{b.entity}</span>
                    <span className="text-slate-500 text-[10px]">[{b.jurisdiction}]</span>
                  </div>
                  <p className="text-2xl font-bold font-mono text-blue-400 mt-2">{b.overnightLiquidity}</p>
                  <p className="text-slate-400 text-[11px] mt-1">Rule: {b.sweepTarget}</p>
                </div>

                <button className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold border border-slate-700 flex items-center gap-1.5 transition-colors">
                  <ArrowRightLeft size={13} /> Initiate Intercompany Wire
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="banking-2" footerNote={"Atlas Global Corporate Commercial Bank • Theme: Banking 2"} />
    </div>
  );
};
