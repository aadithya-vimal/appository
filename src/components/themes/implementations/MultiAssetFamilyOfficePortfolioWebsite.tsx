'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, PieChart, TrendingUp, Shield, Layers, Award, Landmark, Briefcase } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PortfolioHolding {
  id: string;
  name: string;
  assetClass: string;
  allocation: number;
  valuation: string;
  unrealizedGain: string;
}

const HOLDINGS: PortfolioHolding[] = [
  { id: 'h1', name: 'Private Equity Direct Co-Investments', assetClass: 'Private Equity', allocation: 38, valuation: '$182.4M', unrealizedGain: '+42.8%' },
  { id: 'h2', name: 'Prime Commercial Real Estate (London / Zurich)', assetClass: 'Real Assets', allocation: 26, valuation: '$124.8M', unrealizedGain: '+18.4%' },
  { id: 'h3', name: 'Global Direct Venture Syndicate (Series B+)', assetClass: 'Venture Capital', allocation: 20, valuation: '$96.0M', unrealizedGain: '+88.0%' },
  { id: 'h4', name: 'Sovereign Inflation-Linked Bonds', assetClass: 'Fixed Income', allocation: 16, valuation: '$76.8M', unrealizedGain: '+4.2%' },
];

export const MultiAssetFamilyOfficePortfolioWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#FBFBFA] text-[#1E2022] font-sans selection:bg-[#2C3E50] selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="portfolio" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/95 backdrop-blur-md border-b border-[#EAEAE8] px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#F0F0EE] hover:bg-[#E4E4E0] text-[#484A4D] font-medium text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">💼</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-[#1E2022]">
                  VANDERBILT & HAWTHORNE FAMILY OFFICE
                </h1>
                <p className="text-[11px] text-[#7A7E82]">Multi-Generational Wealth Strategy & Private Asset Allocation</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#484A4D]">
            <span>Net Asset Value (NAV): $480.0M</span>
          </div>
        </div>
      </header>

      {/* Main Portfolio Overview */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <section className="bg-white rounded-2xl p-8 md:p-12 border border-[#EAEAE8] shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#EBF3FB] text-[#2471A3] text-xs font-bold">
                <Shield size={14} /> Family Governance Council Report
              </span>
              <h2 className="text-3xl font-light text-[#1E2022] leading-tight">
                Balanced multi-asset wealth preservation matrix.
              </h2>
              <p className="text-sm text-[#5D6369] leading-relaxed">
                Diversified across non-correlated asset classes to compound purchasing power while providing sustainable philanthropic distributions.
              </p>
            </div>

            <div className="bg-[#F8F9FA] p-5 rounded-xl border border-[#EAEAE8] space-y-1 text-center min-w-[180px]">
              <span className="text-[10px] text-[#7A7E82] uppercase font-bold">5-Year IRR</span>
              <p className="text-3xl font-bold font-mono text-emerald-600">+16.4%</p>
              <span className="text-[11px] text-[#5D6369]">Annualized Net Return</span>
            </div>
          </div>
        </section>

        {/* Holdings Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-[#EAEAE8] pb-3">
            <h3 className="text-base font-bold text-[#1E2022] flex items-center gap-2">
              <PieChart size={18} className="text-[#2471A3]" /> Strategic Portfolio Allocations ({HOLDINGS.length})
            </h3>
            <span className="text-xs text-[#7A7E82]">Quarterly mark-to-market audited</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {HOLDINGS.map(h => (
              <div key={h.id} className="bg-white p-6 rounded-2xl border border-[#EAEAE8] hover:border-[#CBD0D6] shadow-xs space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#2471A3] uppercase">{h.assetClass}</span>
                  <span className="font-mono font-bold text-[#1E2022]">{h.allocation}% Alloc</span>
                </div>
                <h4 className="text-base font-bold text-[#1E2022]">{h.name}</h4>
                <div className="pt-3 border-t border-[#F0F0EE] flex justify-between items-center text-xs">
                  <span className="text-[#5D6369]">Valuation: <strong className="text-[#1E2022]">{h.valuation}</strong></span>
                  <span className="text-emerald-600 font-bold">{h.unrealizedGain} Gain</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="portfolio" footerNote={"© 2026 Vanderbilt & Hawthorne Family Office • Private & Confidential • Theme: Portfolio"} />
    </div>
  );
};
