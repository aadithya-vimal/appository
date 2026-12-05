'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, CreditCard, Send, Smartphone, ShieldCheck, ArrowDownLeft, ArrowUpRight, Plus, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FintechTransaction {
  id: string;
  merchant: string;
  category: string;
  amount: string;
  date: string;
  isDebit: boolean;
  icon: string;
}

const TXS: FintechTransaction[] = [
  { id: 'tx1', merchant: 'Blue Bottle Coffee', category: 'Food & Drink', amount: '-$6.50', date: 'Today, 09:14', isDebit: true, icon: '☕' },
  { id: 'tx2', merchant: 'Direct Deposit / TechCorp Payroll', category: 'Income', amount: '+$4,850.00', date: 'Yesterday', isDebit: false, icon: '💼' },
  { id: 'tx3', merchant: 'Apple Store Regent St', category: 'Electronics', amount: '-$1,299.00', date: 'Oct 02', isDebit: true, icon: '📱' },
];

export const NeoBankingCardWalletFintechWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [balance, setBalance] = useState('$18,420.50');
  const [cardFrozen, setCardFrozen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#F7F9FC] text-slate-900 font-sans selection:bg-indigo-600 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="fintech" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/95 backdrop-blur-md border-b border-slate-200 px-6 py-4 shadow-xs">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">💳</span>
              <div>
                <h1 className="text-base font-black tracking-tight text-indigo-950">
                  NEOVALT DIGITAL BANKING
                </h1>
                <p className="text-[11px] text-indigo-600 font-semibold">Zero-Fee Multi-Currency Debit & High-Yield Vault</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              4.8% APY Vault Active
            </span>
          </div>
        </div>
      </header>

      {/* Main NeoBank Space */}
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Virtual Metal Card & Account Balance */}
        <section className="bg-gradient-to-tr from-indigo-950 via-slate-900 to-indigo-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-center md:text-left">
            <span className="text-indigo-300 text-xs font-bold uppercase tracking-wider">Total Available Liquidity</span>
            <h2 className="text-4xl font-black tracking-tight font-mono">{balance}</h2>
            <div className="flex gap-2 pt-2 justify-center md:justify-start">
              <button className="px-4 py-2 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs flex items-center gap-1.5 transition-colors">
                <Send size={13} /> Send Money
              </button>
              <button className="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-xs flex items-center gap-1.5 transition-colors">
                <Plus size={13} /> Add Funds
              </button>
            </div>
          </div>

          {/* Virtual Titanium Debit Card */}
          <div className={`w-full max-w-[18rem] h-44 rounded-2xl p-5 border flex flex-col justify-between transition-all duration-300 shadow-2xl ${
            cardFrozen ? 'bg-slate-800 border-slate-700 opacity-70' : 'bg-gradient-to-br from-indigo-600 to-violet-800 border-indigo-400/40'
          }`}>
            <div className="flex justify-between items-start">
              <span className="font-black text-sm tracking-widest text-white">NEOVALT</span>
              <span className="text-[10px] font-bold uppercase bg-black/30 px-2 py-0.5 rounded text-indigo-200">METAL TIER</span>
            </div>
            <p className="font-mono text-base tracking-widest text-white">•••• •••• •••• 9104</p>
            <div className="flex justify-between items-center text-[10px] text-indigo-200 font-mono">
              <span>ALEX VANCE</span>
              <span>EXP 08/29</span>
            </div>
          </div>
        </section>

        {/* Transactions List */}
        <section className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4 shadow-xs">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">Recent Account Activity</h3>
            <span className="text-xs text-slate-500">Real-time instant push notifications</span>
          </div>

          <div className="space-y-3">
            {TXS.map(tx => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-lg">
                    {tx.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">{tx.merchant}</h4>
                    <span className="text-slate-400 text-[11px]">{tx.category} • {tx.date}</span>
                  </div>
                </div>

                <span className={`font-mono font-bold text-sm ${tx.isDebit ? 'text-slate-900' : 'text-emerald-600'}`}>
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="fintech" footerNote={"NeoValt Financial Technologies Inc. • FDIC Insured up to $2.5M • Theme: Fintech"} />
    </div>
  );
};
