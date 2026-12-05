"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Table, Plus, Download, Filter, FileSpreadsheet } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SpreadsheetWebsiteProps {
  isStandalone?: boolean;
}

export const SpreadsheetWebsite: React.FC<SpreadsheetWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFFFF] text-[#1E293B] font-mono selection:bg-[#22C55E] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="spreadsheet" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-5xl mx-auto space-y-4">
        {/* Spreadsheet Header Toolbar */}
        <div className="p-3 bg-[#F8FAFC] border border-slate-300 rounded-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-sm text-slate-800">Q3_2026_SERIES_B_MODEL.XLSX</span>
          </div>
          <div className="px-3 py-1 bg-white border border-slate-300 rounded text-xs">
            FX: <span className="font-bold text-emerald-600">=SUM(C2:C4) * 1.15</span>
          </div>
        </div>

        {/* Data Grid Matrix */}
        <div className="border border-slate-300 rounded-lg overflow-x-auto text-xs">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-300 text-slate-500">
                <th className="p-2 border-r border-slate-300 w-12 text-center">#</th>
                <th className="p-2 border-r border-slate-300">A (LINE ITEM)</th>
                <th className="p-2 border-r border-slate-300">B (JUL 2026)</th>
                <th className="p-2 border-r border-slate-300">C (AUG 2026)</th>
                <th className="p-2">D (SEP 2026)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200 hover:bg-emerald-50/50">
                <td className="p-2 bg-slate-50 border-r border-slate-300 text-center text-slate-400">1</td>
                <td className="p-2 border-r border-slate-200 font-bold">Annual Recurring Revenue</td>
                <td className="p-2 border-r border-slate-200 text-emerald-600">$1,450,000</td>
                <td className="p-2 border-r border-slate-200 text-emerald-600">$1,720,000</td>
                <td className="p-2 font-bold text-emerald-700">$2,100,000</td>
              </tr>
              <tr className="border-b border-slate-200 hover:bg-emerald-50/50">
                <td className="p-2 bg-slate-50 border-r border-slate-300 text-center text-slate-400">2</td>
                <td className="p-2 border-r border-slate-200 font-bold">COGS (Cloud Compute)</td>
                <td className="p-2 border-r border-slate-200 text-red-500">$240,000</td>
                <td className="p-2 border-r border-slate-200 text-red-500">$280,000</td>
                <td className="p-2 font-bold text-red-600">$310,000</td>
              </tr>
              <tr className="border-b border-slate-200 hover:bg-emerald-50/50">
                <td className="p-2 bg-slate-50 border-r border-slate-300 text-center text-slate-400">3</td>
                <td className="p-2 border-r border-slate-200 font-bold">Gross Margin</td>
                <td className="p-2 border-r border-slate-200 text-emerald-600">83.4%</td>
                <td className="p-2 border-r border-slate-200 text-emerald-600">83.7%</td>
                <td className="p-2 font-bold text-emerald-700">85.2%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="spreadsheet" />
    </div>
  );
};
