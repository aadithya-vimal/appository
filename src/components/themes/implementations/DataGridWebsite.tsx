"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Table, Filter, ArrowUpDown, Download, Search } from "lucide-react";

export const DataGridWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [filterText, setFilterText] = useState("");

  const rows = [
    { id: "TX-9014", asset: "BTC/USDT Perp", side: "LONG", size: "14.280", price: "$64,280.50", pnl: "+$12,410.20", status: "FILLED" },
    { id: "TX-9015", asset: "ETH/USDT Perp", side: "SHORT", size: "84.100", price: "$3,490.10", pnl: "+$4,820.00", status: "FILLED" },
    { id: "TX-9016", asset: "SOL/USDT Perp", side: "LONG", size: "420.000", price: "$148.20", pnl: "-$1,120.40", status: "ACTIVE" },
    { id: "TX-9017", asset: "NVDA 120C 10/24", side: "BUY", size: "50 CTS", price: "$8.40", pnl: "+$6,200.00", status: "FILLED" },
    { id: "TX-9018", asset: "AAPL 220P 11/24", side: "SELL", size: "25 CTS", price: "$4.10", pnl: "+$850.00", status: "FILLED" },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#080C14] text-[#E1E7F0] font-mono selection:bg-[#3B82F6] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#3B82F6] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-blue-600 transition-all shadow-md"
        >
          ← APPOSITORY // DATA-GRID
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-6">
        <header className="border border-slate-800 rounded-xl bg-[#0F1626] p-6 space-y-4 shadow-xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-800 pb-3">
            <span className="text-xs text-[#3B82F6] font-bold uppercase tracking-wider">
              ENTERPRISE AG-GRID // ORDER EXECUTION DESK
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>ROWS: 14,280 TOTAL</span>
              <span>·</span>
              <span className="text-emerald-400 font-bold">VIRTUAL SCROLL: ACTIVE</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center gap-2 bg-[#080C14] border border-slate-700 px-3 py-1.5 rounded-lg text-xs">
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Filter grid data..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="bg-transparent border-none outline-none text-white font-mono placeholder:text-slate-500 w-48 text-xs"
              />
            </div>
            <button className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5 border border-slate-700">
              <Download className="w-3.5 h-3.5" /> EXPORT CSV
            </button>
          </div>
        </header>

        {/* Tabular Data Grid */}
        <div className="border border-slate-800 rounded-xl bg-[#0F1626] overflow-x-auto shadow-2xl">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-[#141C30] border-b border-slate-700 text-slate-400 font-bold text-[11px]">
                <th className="p-3">ORDER ID</th>
                <th className="p-3">INSTRUMENT</th>
                <th className="p-3">SIDE</th>
                <th className="p-3 text-right">SIZE</th>
                <th className="p-3 text-right">PRICE</th>
                <th className="p-3 text-right">UNREALIZED PNL</th>
                <th className="p-3 text-center">STATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {rows.map((r, i) => (
                <tr key={i} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3 text-slate-400 font-bold">{r.id}</td>
                  <td className="p-3 font-bold text-white">{r.asset}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        r.side === "LONG" || r.side === "BUY"
                          ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                          : "bg-red-950 text-red-400 border border-red-800"
                      }`}
                    >
                      {r.side}
                    </span>
                  </td>
                  <td className="p-3 text-right text-slate-200">{r.size}</td>
                  <td className="p-3 text-right text-white font-bold">{r.price}</td>
                  <td
                    className={`p-3 text-right font-bold ${
                      r.pnl.startsWith("+") ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {r.pnl}
                  </td>
                  <td className="p-3 text-center">
                    <span className="text-[10px] text-slate-400 border border-slate-700 px-2 py-0.5 rounded">
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="border-t border-slate-800 pt-3 flex justify-between text-xs text-slate-500 font-bold">
          <span>PAGE 1 OF 572 (25 ITEMS PER PAGE)</span>
          <span>LATENCY: 4.2 MS TO MATCHING ENGINE</span>
        </footer>
      </div>
    </div>
  );
};
