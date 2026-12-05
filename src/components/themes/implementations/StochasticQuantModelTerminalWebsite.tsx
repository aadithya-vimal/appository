'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Cpu, Activity, TrendingUp, Sliders, RefreshCw, Layers, ShieldCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface QuantModel {
  id: string;
  name: string;
  architecture: string;
  annualizedSharpe: string;
  maxDrawdown: string;
  activeCapital: string;
  status: 'Alpha Generating' | 'Calibrating' | 'Risk Throttled';
}

const MODELS: QuantModel[] = [
  { id: 'm1', name: 'Black-Karasinski Yield Curve Arbitrage', architecture: 'Gaussian Short-Rate SDE', annualizedSharpe: '3.42', maxDrawdown: '-2.1%', activeCapital: '$840M', status: 'Alpha Generating' },
  { id: 'm2', name: 'Deep Transformer Order Flow Imbalance', architecture: 'Attention LOB Dynamics', annualizedSharpe: '4.18', maxDrawdown: '-1.4%', activeCapital: '$1.2B', status: 'Alpha Generating' },
  { id: 'm3', name: 'Cross-Sectional Commodity Momentum', architecture: 'Cointegration & Kalman Filtering', annualizedSharpe: '2.64', maxDrawdown: '-4.8%', activeCapital: '$420M', status: 'Calibrating' },
];

export const StochasticQuantModelTerminalWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedModelIndex, setSelectedModelIndex] = useState(0);

  const activeModel = MODELS[selectedModelIndex];

  return (
    <div className="relative min-h-screen bg-[#06080D] text-slate-200 font-mono selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="quantitative" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0B0E17] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">📐</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  STOCHASTIC QUANTITATIVE LABS
                </h1>
                <p className="text-[10px] text-slate-500">Continuous-Time Stochastic Calculus & High-Frequency Alpha Models</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/30 font-bold">
              Monte Carlo: 1,000,000 Paths Converged
            </span>
          </div>
        </div>
      </header>

      {/* Main Quantitative Studio */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Model Spotlight */}
        <section className="bg-[#0B0F19] rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                ACTIVE PRODUCTION ALPHA STRATEGY
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {activeModel.name}
              </h2>
              <p className="text-slate-400 text-xs">
                Architecture: <strong className="text-slate-200">{activeModel.architecture}</strong> • Managed AUM: <strong className="text-emerald-400">{activeModel.activeCapital}</strong>
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#0F1422] p-3 rounded border border-slate-800 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">ANNUAL SHARPE</span>
                <span className="text-base font-bold text-emerald-400">{activeModel.annualizedSharpe}</span>
              </div>
              <div className="bg-[#0F1422] p-3 rounded border border-slate-800 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">MAX DRAWDOWN</span>
                <span className="text-base font-bold text-cyan-400">{activeModel.maxDrawdown}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Strategies Roster */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Cpu size={16} className="text-emerald-400" /> Deployed Quantitative Alpha Models ({MODELS.length})
            </h3>
            <span className="text-slate-500">Live parameter re-estimation active</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MODELS.map((m, idx) => (
              <div
                key={m.id}
                onClick={() => setSelectedModelIndex(idx)}
                className={`p-5 rounded-lg border cursor-pointer transition-all ${
                  selectedModelIndex === idx
                    ? 'bg-[#0F1422] border-emerald-500 shadow-md shadow-emerald-500/10'
                    : 'bg-[#0B0F19] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center text-[10px] text-slate-400 mb-2">
                  <span className="text-emerald-400 font-bold">{m.status}</span>
                  <span>{m.activeCapital}</span>
                </div>
                <h4 className="font-bold text-white text-sm mb-1">{m.name}</h4>
                <p className="text-slate-400 text-[11px] mb-3">{m.architecture}</p>
                <div className="pt-2 border-t border-slate-800 flex justify-between text-slate-300">
                  <span>Sharpe: <strong className="text-emerald-400">{m.annualizedSharpe}</strong></span>
                  <span>DD: <strong className="text-cyan-400">{m.maxDrawdown}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="quantitative" footerNote={"Stochastic Quantitative Labs • Continuous-Time Asset Pricing • Theme: Quantitative"} />
    </div>
  );
};
