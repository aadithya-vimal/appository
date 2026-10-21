"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Coins, TrendingUp, ShieldCheck, ArrowDownUp, Fuel } from "lucide-react";

interface CryptoWebsiteProps {
  isStandalone?: boolean;
}

export const CryptoWebsite: React.FC<CryptoWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [gasGwei, setGasGwei] = useState(14);

  return (
    <div className="relative min-h-screen w-full bg-[#080B11] text-[#E2E8F0] font-mono selection:bg-[#3B82F6] selection:text-white overflow-x-hidden text-left p-4 sm:p-8">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black text-[#38BDF8] border border-[#38BDF8] text-xs font-bold uppercase tracking-wider hover:bg-[#38BDF8] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // DEX-SWAP
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-6">
        <header className="p-6 rounded-2xl bg-[#0F172A] border border-[#1E293B] shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#38BDF8] uppercase tracking-widest block">
              DECENTRALIZED LIQUIDITY PROTOCOL · UNISWAP V3 POOLS
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-white tracking-tight">
              Automated Market Maker (AMM)
            </h1>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-black border border-slate-700 rounded-lg text-xs">
            <Fuel className="w-4 h-4 text-amber-400" />
            <span className="text-slate-300">GAS: <strong className="text-white">{gasGwei} GWEI</strong></span>
          </div>
        </header>

        {/* Token Swap Card */}
        <div className="p-6 rounded-3xl bg-[#0F172A] border border-[#1E293B] shadow-2xl space-y-4 max-w-md mx-auto">
          <div className="p-4 bg-black/60 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>YOU PAY</span>
              <span>BALANCE: 4.82 ETH</span>
            </div>
            <div className="flex justify-between items-center">
              <input type="text" readOnly value="2.5" className="text-3xl font-bold bg-transparent text-white outline-none w-32" />
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-bold text-white">ETH</span>
            </div>
          </div>

          <div className="flex justify-center -my-2 relative z-10">
            <div className="p-2 bg-[#1E293B] rounded-full border border-slate-700 text-[#38BDF8]">
              <ArrowDownUp className="w-4 h-4" />
            </div>
          </div>

          <div className="p-4 bg-black/60 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>YOU RECEIVE</span>
              <span>ESTIMATED</span>
            </div>
            <div className="flex justify-between items-center">
              <input type="text" readOnly value="6,842.50" className="text-3xl font-bold bg-transparent text-white outline-none w-48" />
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-bold text-white">USDC</span>
            </div>
          </div>

          <button className="w-full py-4 rounded-2xl bg-[#38BDF8] hover:bg-sky-400 text-black font-bold text-sm uppercase tracking-wider transition-colors shadow-lg shadow-sky-500/20">
            SWAP TOKENS
          </button>
        </div>
      </div>
    </div>
  );
};
