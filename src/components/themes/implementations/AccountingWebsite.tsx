"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Calculator, CheckCircle2, FileSpreadsheet, Plus, ArrowDownRight, Scale, ShieldCheck } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AccountingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [entries, setEntries] = useState([
    { date: "2026-08-01", ref: "JE-1042", account: "1010 · Operating Cash", debit: "$45,000.00", credit: "-", entity: "Appository Corp" },
    { date: "2026-08-01", ref: "JE-1042", account: "4010 · Subscription Revenue", debit: "-", credit: "$45,000.00", entity: "Customer Direct" },
    { date: "2026-08-02", ref: "JE-1043", account: "5020 · Cloud Infrastructure", debit: "$8,450.00", credit: "-", entity: "Vercel / AWS" },
    { date: "2026-08-02", ref: "JE-1043", account: "2010 · Accounts Payable", debit: "-", credit: "$8,450.00", entity: "Vendor Pay" },
    { date: "2026-08-03", ref: "JE-1044", account: "6010 · Design Engineering Wages", debit: "$18,500.00", credit: "-", entity: "Payroll Treasury" },
    { date: "2026-08-03", ref: "JE-1044", account: "1010 · Operating Cash", debit: "-", credit: "$18,500.00", entity: "Bank Wire" },
  ]);

  const [totalDebits, setTotalDebits] = useState(71950);
  const [totalCredits, setTotalCredits] = useState(71950);
  const [newEntryAdded, setNewEntryAdded] = useState(false);

  const handlePostEntry = () => {
    if (!newEntryAdded) {
      setEntries([
        ...entries,
        { date: "2026-08-04", ref: "JE-1045", account: "1020 · Treasury Reserve", debit: "$12,000.00", credit: "-", entity: "Capital Yield" },
        { date: "2026-08-04", ref: "JE-1045", account: "3010 · Retained Earnings", debit: "-", credit: "$12,000.00", entity: "Equity Account" },
      ]);
      setTotalDebits((d) => d + 12000);
      setTotalCredits((c) => c + 12000);
      setNewEntryAdded(true);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F4F6F8] text-[#1E293B] font-mono selection:bg-[#10B981] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="accounting" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">
      {/* Floating Standalone Return Button */}

      {/* Main Ledger Book Frame */}
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Accounting Header Bar */}
        <header className="p-5 rounded-lg bg-white border border-[#CBD5E1] shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#059669]">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900">
                  APPOSITORY GENERAL LEDGER & AUDIT TRAIL
                </h1>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  PERIOD: Q3-2026 ACTIVE
                </span>
              </div>
              <span className="text-xs text-slate-500 font-sans">
                Double-Entry Accounting System · GAAP & IFRS Strict Compliance
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block uppercase">TRIAL BALANCE VARIANCE</span>
              <span className="font-bold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                BALANCED ($0.00 DIFFERENCE)
              </span>
            </div>
          </div>
        </header>

        {/* Ledger Summary Cards */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-4"}`}>
          <div className="p-4 rounded-lg bg-white border border-[#CBD5E1] shadow-sm">
            <span className="text-[10px] text-slate-500 font-bold uppercase">TOTAL DEBITS (DR)</span>
            <div className="text-xl font-bold text-slate-900 mt-1">${totalDebits.toLocaleString()}.00</div>
            <span className="text-[11px] text-emerald-600 font-sans mt-1 block">Verified Inflow</span>
          </div>

          <div className="p-4 rounded-lg bg-white border border-[#CBD5E1] shadow-sm">
            <span className="text-[10px] text-slate-500 font-bold uppercase">TOTAL CREDITS (CR)</span>
            <div className="text-xl font-bold text-slate-900 mt-1">${totalCredits.toLocaleString()}.00</div>
            <span className="text-[11px] text-emerald-600 font-sans mt-1 block">Balanced Outflow</span>
          </div>

          <div className="p-4 rounded-lg bg-white border border-[#CBD5E1] shadow-sm">
            <span className="text-[10px] text-slate-500 font-bold uppercase">NET INCOME TO DATE</span>
            <div className="text-xl font-bold text-[#059669] mt-1">+$18,050.00</div>
            <span className="text-[11px] text-slate-400 font-sans mt-1 block">Operating Margin 40.1%</span>
          </div>

          <div className="p-4 rounded-lg bg-white border border-[#CBD5E1] shadow-sm flex flex-col justify-between">
            <span className="text-[10px] text-slate-500 font-bold uppercase">AUDIT VERIFICATION</span>
            <div className="flex items-center gap-1.5 text-xs text-blue-600 font-bold mt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>SARBANES-OXLEY 404</span>
            </div>
            <span className="text-[10px] text-slate-400 font-sans">Hash: 0x8F4A_LEDGER</span>
          </div>
        </div>

        {/* General Journal Ledger Sheet (Green-Bar Paper Row Alternation) */}
        <section className="bg-white rounded-lg border border-[#CBD5E1] shadow-sm overflow-hidden">
          <div className="p-4 border-b border-[#CBD5E1] flex flex-wrap items-center justify-between gap-4 bg-slate-50">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs uppercase tracking-wider text-slate-700">
                GENERAL JOURNAL TRANSACTIONS
              </span>
              <span className="text-xs text-slate-400 font-sans">({entries.length} Balanced Line Items)</span>
            </div>

            <button
              onClick={handlePostEntry}
              disabled={newEntryAdded}
              className={`px-4 py-1.5 text-xs font-bold rounded flex items-center gap-1.5 transition-colors ${
                newEntryAdded
                  ? "bg-slate-200 text-slate-500 cursor-not-allowed"
                  : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{newEntryAdded ? "JOURNAL ENTRY POSTED" : "POST BALANCED JOURNAL ENTRY"}</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-300 text-slate-600 uppercase text-[10px] font-bold">
                  <th className="p-3">Date</th>
                  <th className="p-3">Ref ID</th>
                  <th className="p-3">Account Code & Description</th>
                  <th className="p-3 text-right">Debit ($ DR)</th>
                  <th className="p-3 text-right">Credit ($ CR)</th>
                  <th className="p-3">Entity / Payee</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-slate-200 font-mono ${
                      idx % 2 === 0 ? "bg-[#F0FDF4]/30" : "bg-white"
                    } hover:bg-emerald-50/50 transition-colors`}
                  >
                    <td className="p-3 text-slate-600">{row.date}</td>
                    <td className="p-3 text-blue-600 font-bold">{row.ref}</td>
                    <td className="p-3 font-semibold text-slate-800">{row.account}</td>
                    <td className="p-3 text-right font-bold text-slate-900">{row.debit}</td>
                    <td className="p-3 text-right font-bold text-slate-900">{row.credit}</td>
                    <td className="p-3 text-slate-500 font-sans text-[11px]">{row.entity}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 border-t-2 border-slate-400 font-bold text-slate-900 text-xs">
                  <td colSpan={3} className="p-3 text-right uppercase tracking-wider">
                    TOTAL BALANCED LEDGER:
                  </td>
                  <td className="p-3 text-right text-emerald-700 font-black">${totalDebits.toLocaleString()}.00</td>
                  <td className="p-3 text-right text-emerald-700 font-black">${totalCredits.toLocaleString()}.00</td>
                  <td className="p-3 text-emerald-600 text-[10px]">Δ = $0.00 (EXACT MATCH)</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>
      </div>
      <ThemeEcosystemSuite slug="accounting" />
    </div>
  );
};
