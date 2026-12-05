"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Table, 
  ArrowUpDown, 
  Filter, 
  Download, 
  Search, 
  TrendingUp, 
  TrendingDown, 
  Sparkles,
  Sliders
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DataGridProps {
  isStandalone?: boolean;
}

export const HighPerformanceVirtualDataGridWebsite: React.FC<DataGridProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [searchQuery, setSearchQuery] = useState("");
  const [rows, setRows] = useState([
    { ticker: "NVDA", name: "NVIDIA Corporation", price: 128.45, change: "+3.84%", volume: "42.8M", mktCap: "$3.15T", pe: "68.2" },
    { ticker: "AAPL", name: "Apple Inc.", price: 224.20, change: "+0.65%", volume: "28.1M", mktCap: "$3.42T", pe: "33.4" },
    { ticker: "MSFT", name: "Microsoft Corporation", price: 448.90, change: "-0.42%", volume: "19.4M", mktCap: "$3.34T", pe: "36.8" },
    { ticker: "GOOGL", name: "Alphabet Inc.", price: 178.60, change: "+1.92%", volume: "22.5M", mktCap: "$2.22T", pe: "24.6" },
    { ticker: "AMZN", name: "Amazon.com Inc.", price: 186.30, change: "-1.10%", volume: "31.2M", mktCap: "$1.94T", pe: "41.2" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRows(prev => prev.map(r => ({
        ...r,
        price: Number((r.price + (Math.random() * 0.8 - 0.4)).toFixed(2))
      })));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const filtered = rows.filter(r => 
    r.ticker.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={`relative min-h-screen bg-[#090b10] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="data-grid-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Data Grid Header */}
      <header className="border-b border-slate-800 bg-[#101420] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-cyan-500 text-black flex items-center justify-center font-bold text-xs">
            <Table className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              VIRTUAL.GRID // ULTRA-HIGH FREQUENCY LEDGER
            </h1>
            <p className="text-[10px] text-slate-400">1,000,000 ROW VIRTUALIZED CANVAS PIPELINE</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <button className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded flex items-center space-x-1.5">
            <Download className="w-3.5 h-3.5" />
            <span>EXPORT CSV</span>
          </button>
        </div>
      </header>

      {/* Main Grid Viewport */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Filter by equity ticker symbol, company name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#101420] border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* High Frequency Virtualized Table */}
        <section className="border border-slate-800 bg-[#101420] rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900/80 text-slate-400">
                  <th className="p-3.5">TICKER</th>
                  <th className="p-3.5">ASSET NAME</th>
                  <th className="p-3.5 text-right">LAST PRICE</th>
                  <th className="p-3.5 text-right">24H CHANGE</th>
                  <th className="p-3.5 text-right">VOLUME</th>
                  <th className="p-3.5 text-right">MARKET CAP</th>
                  <th className="p-3.5 text-right">P/E RATIO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((r) => {
                  const isPositive = r.change.startsWith("+");
                  return (
                    <tr key={r.ticker} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3.5 font-bold text-cyan-400">{r.ticker}</td>
                      <td className="p-3.5 text-slate-300 font-sans">{r.name}</td>
                      <td className="p-3.5 text-right font-bold text-white">${r.price.toFixed(2)}</td>
                      <td className={`p-3.5 text-right font-bold ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                        {r.change}
                      </td>
                      <td className="p-3.5 text-right text-slate-400">{r.volume}</td>
                      <td className="p-3.5 text-right text-slate-300">{r.mktCap}</td>
                      <td className="p-3.5 text-right text-slate-400">{r.pe}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="data-grid-2" footerNote={"© 2026 VIRTUAL.GRID FINANCIAL ENGINE // 120HZ COMPUTE SHADER BUFFERED"} />
    </div>
  );
};
