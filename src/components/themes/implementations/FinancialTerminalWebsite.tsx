"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { TrendingUp, DollarSign, Activity, BarChart3, LineChart } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FinancialTerminalWebsiteProps {
  isStandalone?: boolean;
}

export const FinancialTerminalWebsite: React.FC<FinancialTerminalWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000000] text-[#FF9900] font-mono selection:bg-[#FF9900] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="financial-terminal" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-5xl mx-auto space-y-6">
        <header className="p-6 bg-[#0E0E0E] border-2 border-[#FF9900] space-y-2 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#FF9900] border-b border-[#FF9900]/40 pb-2">
            <span>GLOBAL EQUITIES DESK · MULTI-ASSET TRADING</span>
            <span>TIME: 14:48:22 EST</span>
            <span>FEED: BATS/EDGX REAL-TIME</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold uppercase text-white">
            EQUITY ORDER BOOK (LEVEL II)
          </h1>
          <p className="text-xs text-[#FF9900]">
            Institutional trade execution blotter, smart order routing, and tick-by-tick order depth.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          <div className="p-4 bg-[#0A0A0A] border border-[#FF9900]/50 space-y-2 text-xs">
            <div className="text-emerald-400 font-bold border-b border-neutral-800 pb-1">BIDS (BUY ORDERS)</div>
            <div className="flex justify-between text-white"><span>10,000 SHARES</span><span className="text-emerald-400 font-bold">$184.22</span></div>
            <div className="flex justify-between text-white"><span>25,000 SHARES</span><span className="text-emerald-400 font-bold">$184.21</span></div>
            <div className="flex justify-between text-white"><span>14,500 SHARES</span><span className="text-emerald-400 font-bold">$184.20</span></div>
          </div>
          <div className="p-4 bg-[#0A0A0A] border border-[#FF9900]/50 space-y-2 text-xs">
            <div className="text-red-400 font-bold border-b border-neutral-800 pb-1">ASKS (SELL ORDERS)</div>
            <div className="flex justify-between text-white"><span>12,200 SHARES</span><span className="text-red-400 font-bold">$184.24</span></div>
            <div className="flex justify-between text-white"><span>18,000 SHARES</span><span className="text-red-400 font-bold">$184.25</span></div>
            <div className="flex justify-between text-white"><span>32,000 SHARES</span><span className="text-red-400 font-bold">$184.26</span></div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="financial-terminal" />
    </div>
  );
};
