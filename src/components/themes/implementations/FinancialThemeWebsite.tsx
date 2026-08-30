"use client";

import React, { useState } from "react";
import { TrendingUp, TrendingDown, DollarSign, Activity, BarChart3, ArrowUpRight, ArrowDownRight, RefreshCw, Zap } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface FinancialThemeWebsiteProps {
  themeName?: string;
  isStandalone?: boolean;
}

export const FinancialThemeWebsite: React.FC<FinancialThemeWebsiteProps> = ({
  themeName = "Financial Terminal",
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activePair, setActivePair] = useState("BTC/USD");
  const [orderType, setOrderType] = useState<"BUY" | "SELL">("BUY");

  const pairs = [
    { symbol: "BTC/USD", price: "$64,280.50", change: "+3.42%", up: true, vol: "$1.84B" },
    { symbol: "ETH/USD", price: "$3,490.15", change: "+2.18%", up: true, vol: "$920M" },
    { symbol: "SOL/USD", price: "$148.70", change: "-1.15%", up: false, vol: "$410M" },
    { symbol: "APPO/USD", price: "$12.45", change: "+14.80%", up: true, vol: "$85M" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#080B11] text-[#E2E8F0] font-mono selection:bg-[#10B981] selection:text-black overflow-x-hidden text-left p-3 sm:p-6">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#0F172A] border border-[#1E293B] hover:border-[#10B981] text-[#10B981] text-xs font-bold rounded shadow-lg transition-all"
        >
          ← APPOSITORY
        </a>
      )}

      <div className="max-w-7xl mx-auto space-y-4">
        {/* Ticker Tape Top Bar */}
        <header className="p-3 rounded-lg bg-[#0E131F] border border-[#1E293B] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#10B981]/20 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-bold text-white tracking-wider uppercase text-sm">
                {themeName} // QUANT TERMINAL
              </h1>
              <span className="text-[10px] text-slate-400">EDGE ENGINE v4.8 • LATENCY 0.12ms</span>
            </div>
          </div>

          {/* Real-time Tickers */}
          <div className="flex items-center gap-4 overflow-x-auto text-[11px]">
            {pairs.map((p) => (
              <div
                key={p.symbol}
                onClick={() => setActivePair(p.symbol)}
                className={`flex items-center gap-2 px-2.5 py-1 rounded cursor-pointer transition-colors ${
                  activePair === p.symbol ? "bg-[#1E293B] border border-blue-500/50" : "hover:bg-[#1E293B]/50"
                }`}
              >
                <span className="font-bold text-slate-300">{p.symbol}</span>
                <span className="text-white">{p.price}</span>
                <span className={`flex items-center font-bold ${p.up ? "text-emerald-400" : "text-rose-400"}`}>
                  {p.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {p.change}
                </span>
              </div>
            ))}
          </div>
        </header>

        {/* Main Trading Workspace Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Main Chart Simulator (8 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-8"} p-5 rounded-lg bg-[#0E131F] border border-[#1E293B] space-y-4`}>
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3 text-xs">
              <div className="flex items-center gap-4">
                <span className="text-lg font-bold text-white">{activePair}</span>
                <span className="text-emerald-400 font-bold text-sm">+3.42% Today</span>
                <span className="text-slate-400">Vol: $1.84B</span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <span className="px-2 py-0.5 rounded bg-[#1E293B] text-white">1H</span>
                <span className="px-2 py-0.5 rounded hover:bg-[#1E293B]">4H</span>
                <span className="px-2 py-0.5 rounded hover:bg-[#1E293B]">1D</span>
              </div>
            </div>

            {/* Simulated Candlestick Chart Bars */}
            <div className="h-60 flex items-end gap-1.5 pt-4 border-b border-[#1E293B] pb-4">
              {[35, 45, 60, 52, 70, 65, 80, 75, 90, 85, 78, 92, 88, 95, 100, 94, 98, 105, 100, 110, 115, 108, 120].map((val, i) => {
                const isGreen = i % 3 !== 0;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                    {/* Upper wick */}
                    <div className={`w-[1px] ${isGreen ? "bg-emerald-400" : "bg-rose-400"} h-2`} />
                    {/* Candle body */}
                    <div
                      style={{ height: `${val * 0.45}%` }}
                      className={`w-full rounded-sm ${isGreen ? "bg-emerald-500" : "bg-rose-500"}`}
                    />
                    {/* Lower wick */}
                    <div className={`w-[1px] ${isGreen ? "bg-emerald-400" : "bg-rose-400"} h-2`} />
                  </div>
                );
              })}
            </div>

            {/* Sub-indicators telemetry */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs pt-1">
              <div className="p-2 rounded bg-[#080B11]">
                <span className="text-slate-500 block text-[10px]">RSI (14)</span>
                <span className="font-bold text-white">62.4 (NEUTRAL)</span>
              </div>
              <div className="p-2 rounded bg-[#080B11]">
                <span className="text-slate-500 block text-[10px]">MACD (12,26)</span>
                <span className="font-bold text-emerald-400">+142.18</span>
              </div>
              <div className="p-2 rounded bg-[#080B11]">
                <span className="text-slate-500 block text-[10px]">DEPTH 2%</span>
                <span className="font-bold text-white">$4.12M</span>
              </div>
              <div className="p-2 rounded bg-[#080B11]">
                <span className="text-slate-500 block text-[10px]">SPEED</span>
                <span className="font-bold text-blue-400">12,400 TPS</span>
              </div>
            </div>
          </div>

          {/* Order Book & Execution Console (4 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-4"} p-5 rounded-lg bg-[#0E131F] border border-[#1E293B] space-y-4 flex flex-col justify-between`}>
            <div>
              <div className="flex items-center justify-between border-b border-[#1E293B] pb-2 text-xs">
                <span className="font-bold text-white">LIVE ORDER BOOK</span>
                <span className="text-slate-400">DEPTH (20)</span>
              </div>

              {/* Simulated Order Book Rows */}
              <div className="space-y-1 text-xs pt-2">
                {[
                  { price: "64,310.00", size: "1.420 BTC", total: "$91.3K", type: "sell" },
                  { price: "64,305.50", size: "0.850 BTC", total: "$54.6K", type: "sell" },
                  { price: "64,295.00", size: "2.100 BTC", total: "$135.0K", type: "sell" },
                  { price: "64,280.50", size: "SPREAD", total: "$0.50", type: "mid" },
                  { price: "64,275.00", size: "1.890 BTC", total: "$121.4K", type: "buy" },
                  { price: "64,260.00", size: "3.450 BTC", total: "$221.7K", type: "buy" },
                  { price: "64,250.00", size: "5.120 BTC", total: "$328.9K", type: "buy" },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    className={`flex justify-between py-0.5 px-1.5 rounded ${
                      row.type === "sell"
                        ? "text-rose-400 bg-rose-950/20"
                        : row.type === "buy"
                        ? "text-emerald-400 bg-emerald-950/20"
                        : "text-slate-400 font-bold bg-[#1E293B]"
                    }`}
                  >
                    <span>{row.price}</span>
                    <span>{row.size}</span>
                    <span className="text-slate-500">{row.total}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Execution Form */}
            <div className="pt-4 border-t border-[#1E293B] space-y-3">
              <div className="flex gap-2">
                <button
                  onClick={() => setOrderType("BUY")}
                  className={`flex-1 py-1.5 text-xs font-bold rounded transition-colors ${
                    orderType === "BUY" ? "bg-emerald-500 text-black" : "bg-[#1E293B] text-slate-300"
                  }`}
                >
                  BUY LONG
                </button>
                <button
                  onClick={() => setOrderType("SELL")}
                  className={`flex-1 py-1.5 text-xs font-bold rounded transition-colors ${
                    orderType === "SELL" ? "bg-rose-500 text-white" : "bg-[#1E293B] text-slate-300"
                  }`}
                >
                  SELL SHORT
                </button>
              </div>
              <button className="w-full py-2.5 bg-[#1E293B] hover:bg-blue-600 hover:text-white text-blue-400 text-xs font-bold uppercase tracking-wider rounded transition-colors">
                PLACE INSTANT LIMIT ORDER
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
