'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Coins, ShieldCheck, Zap, Lock, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface VaultStrategy {
  id: string;
  tokenPair: string;
  protocol: string;
  apy: string;
  tvl: string;
  safetyScore: string;
  riskRating: 'Low' | 'Medium' | 'High';
}

const VAULTS: VaultStrategy[] = [
  { id: 'v1', tokenPair: 'USDC / USDe Delta-Neutral', protocol: 'Ethena & Aave v3', apy: '14.8%', tvl: '$248.5M', safetyScore: '94/100', riskRating: 'Low' },
  { id: 'v2', tokenPair: 'wstETH / ETH Liquid Restaking', protocol: 'EigenLayer & Lido', apy: '6.4%', tvl: '$890.2M', safetyScore: '98/100', riskRating: 'Low' },
  { id: 'v3', tokenPair: 'SOL / JupSOL Concentrated LP', protocol: 'Kamino & Raydium', apy: '28.4%', tvl: '$74.1M', safetyScore: '86/100', riskRating: 'Medium' },
];

export const DeFiProtocolYieldVaultWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [walletConnected, setWalletConnected] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#07080D] text-slate-200 font-mono selection:bg-purple-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="web3" isStandalone={isStandalone} />
      <div id="hero">
      {/* Web3 Header */}
      <header className=" bg-[#0C0E17] border-b border-purple-900/30 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-purple-400 font-bold border border-purple-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🌐</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  AURA DEFI AUTOMATED YIELD VAULTS
                </h1>
                <p className="text-[10px] text-slate-500">Autonomous Smart Contract Yield Compounding & Restaking</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setWalletConnected(!walletConnected)}
              className={`px-3 py-1.5 rounded font-bold text-xs transition-all ${
                walletConnected
                  ? 'bg-purple-950 text-purple-300 border border-purple-500/40'
                  : 'bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/20'
              }`}
            >
              {walletConnected ? '0x84a2...91d4' : 'Connect Web3 Wallet'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Yield Dashboard */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Protocol Overview Hero */}
        <section className="bg-gradient-to-r from-[#120D22] via-[#0E0B1A] to-[#150F26] rounded-xl p-6 border border-purple-900/40 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/30">
                AUDITED BY OPENZEPPELIN & TRAIL OF BITS
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Institutional-Grade On-Chain Yield Engine
              </h2>
              <p className="text-slate-400 text-xs">
                Delta-neutral hedging, automated gas-efficient harvest compounding, and verifiable proof-of-reserves.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#17122B] p-3 rounded border border-purple-900/40 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block">TOTAL VALUE LOCKED</span>
                <span className="text-base font-bold text-white font-mono">$1.21 Billion</span>
              </div>
              <div className="bg-[#17122B] p-3 rounded border border-purple-900/40 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block">AVG WEIGHTED APY</span>
                <span className="text-base font-bold text-emerald-400 font-mono">11.4%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Vaults Directory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Coins size={16} className="text-purple-400" /> Active Yield Compounding Vaults ({VAULTS.length})
            </h3>
            <span className="text-slate-500">Auto-compound interval: 6 Hours</span>
          </div>

          <div className="space-y-3">
            {VAULTS.map(vault => (
              <div
                key={vault.id}
                className="bg-[#0E0C17] p-5 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-purple-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-base">{vault.tokenPair}</h4>
                    <span className="text-slate-500 text-[11px]">[{vault.protocol}]</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-1">
                    TVL: <strong className="text-slate-200">{vault.tvl}</strong> • Security Score: <strong className="text-emerald-400">{vault.safetyScore}</strong> • Risk: {vault.riskRating}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-lg font-bold text-emerald-400 font-mono">{vault.apy}</span>
                    <span className="text-slate-500 block text-[10px]">NET APY</span>
                  </div>
                  <button className="px-4 py-2 rounded bg-purple-600 hover:bg-purple-500 text-white font-bold transition-colors">
                    Deposit Vault
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="web3" footerNote={"Aura DeFi Yield Compounding Protocol • EVM & SVM Smart Contracts • Theme: Web3"} />
    </div>
  );
};
