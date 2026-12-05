'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Landmark, Shield, Lock, CreditCard, ChevronRight, CheckCircle2, Key } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface VaultAccount {
  id: string;
  accountType: string;
  currency: string;
  balance: string;
  custodyLocation: string;
  encryptedRef: string;
}

const ACCOUNTS: VaultAccount[] = [
  { id: 'acc1', accountType: 'Allocated Physical Gold Bullion', currency: 'XAU', balance: '1,450.00 oz', custodyLocation: 'Zurich Deep Alpine Depository', encryptedRef: 'CH-884-VAULT-01' },
  { id: 'acc2', accountType: 'Swiss Franc Liquidity Tier-1', currency: 'CHF', balance: '12,480,000.00', custodyLocation: 'Geneva Central Vault', encryptedRef: 'CH-192-LIQ-09' },
  { id: 'acc3', accountType: 'Multi-Currency Settlement Reserve', currency: 'USD / EUR / GBP', balance: '8,950,000.00', custodyLocation: 'Singapore Bullion Clearing', encryptedRef: 'SG-402-SET-44' },
];

export const PrivateWealthVaultBankingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [vaultUnlocked, setVaultUnlocked] = useState(true);

  return (
    <div className="relative min-h-screen bg-[#0B0D12] text-slate-200 font-serif selection:bg-amber-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="banking" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0E1118]/90 backdrop-blur-md border-b border-amber-900/30 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between font-sans">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-400 font-semibold text-xs border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏦</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white font-serif">
                  BANQUE PRIVÉE HAUTE-SAVOIE
                </h1>
                <p className="text-[11px] text-slate-400">Founded 1842 • Discrete Swiss Private Banking & Sovereign Custody</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1 text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded border border-emerald-500/30 font-bold">
              <Shield size={13} /> 256-Bit Hardware Token Validated
            </span>
          </div>
        </div>
      </header>

      {/* Main Banking Space */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Heritage Hero Banner */}
        <section className="bg-gradient-to-br from-[#131722] via-[#0E1118] to-[#1A1D28] rounded-2xl p-8 md:p-14 border border-amber-900/40 shadow-2xl space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-amber-950/60 text-amber-400 text-xs font-sans font-bold border border-amber-500/30">
            <Lock size={14} /> Sovereign Level Custody Security
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-white leading-tight max-w-3xl">
            Absolute discretion, intergenerational wealth preservation.
          </h2>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl font-sans leading-relaxed">
            Unleveraged balance sheet backing, unsegregated bullion allocations, and confidential family office advisory for principals worldwide.
          </p>
        </section>

        {/* Client Vault Holdings */}
        <section className="space-y-6 font-sans">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 font-serif">
              <Landmark size={20} className="text-amber-500" /> Allocated Custody Accounts
            </h3>
            <span className="text-xs text-slate-400 font-mono">Status: Verified in Depository</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACCOUNTS.map(acc => (
              <div
                key={acc.id}
                className="bg-[#121620] rounded-2xl p-6 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
                    <span>{acc.currency}</span>
                    <span className="text-amber-400">{acc.encryptedRef}</span>
                  </div>
                  <h4 className="text-base font-semibold text-white mt-3 font-serif">{acc.accountType}</h4>
                  <p className="text-2xl font-bold font-mono text-amber-400 mt-2">{acc.balance}</p>
                  <p className="text-xs text-slate-400 mt-2">{acc.custodyLocation}</p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <CheckCircle2 size={14} /> Physical Audit Clean
                  </span>
                  <button className="text-amber-400 hover:underline">Transfer</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="banking" footerNote={"Banque Privée Haute-Savoie S.A. • FINMA Regulated • Theme: Banking"} />
    </div>
  );
};
