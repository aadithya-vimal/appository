'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Database, Layers, GitFork, ShieldCheck, HardDrive, Cpu, Terminal } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DatasetTable {
  id: string;
  name: string;
  format: 'Iceberg' | 'Delta' | 'Hudi';
  sizeBytes: string;
  rowCount: string;
  tier: 'Gold' | 'Silver' | 'Bronze';
  lastCompacted: string;
}

const TABLES: DatasetTable[] = [
  { id: 'tb1', name: 'gold_analytics.global_telemetry_events', format: 'Iceberg', sizeBytes: '14.2 TB', rowCount: '48.9B', tier: 'Gold', lastCompacted: '12m ago' },
  { id: 'tb2', name: 'silver_cleansed.user_order_transactions', format: 'Delta', sizeBytes: '4.8 TB', rowCount: '12.4B', tier: 'Silver', lastCompacted: '1h ago' },
  { id: 'tb3', name: 'bronze_raw.iot_sensor_stream_dump', format: 'Hudi', sizeBytes: '89.4 TB', rowCount: '310.2B', tier: 'Bronze', lastCompacted: '4h ago' },
];

export const DataLakehouseEnterprisePlatformWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedFormat, setSelectedFormat] = useState<string>('All');

  const filteredTables =
    selectedFormat === 'All' ? TABLES : TABLES.filter(t => t.format === selectedFormat);

  return (
    <div className="relative min-h-screen bg-[#070A10] text-slate-200 font-mono selection:bg-blue-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="data-enterprise" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0B0E17] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-blue-400 font-bold border border-blue-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🗄️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  HYDROLAKE DATA PLATFORM
                </h1>
                <p className="text-[10px] text-slate-500">Petabyte Lakehouse Storage, ACID Governance & Vector Embeddings</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-blue-400 bg-blue-950/60 px-2.5 py-1 rounded border border-blue-500/30 font-bold">
              <Database size={13} /> Apache Iceberg v3 Engine
            </span>
          </div>
        </div>
      </header>

      {/* Main Lakehouse View */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Banner Hero */}
        <section className="bg-[#0B0F19] rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-500/30">
                LAKEHOUSE VOLUME: 108.4 PB MANAGED
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Unified Storage, Metadata & Compute Tier
              </h2>
              <p className="text-slate-400 text-xs">
                Time-travel queries, partition pruning, and automated columnar z-ordering across cloud buckets.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#0F1422] p-3 rounded border border-slate-800 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block">TOTAL QUERIES/S</span>
                <span className="text-base font-bold text-emerald-400">148,200</span>
              </div>
              <div className="bg-[#0F1422] p-3 rounded border border-slate-800 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block">COMPRESSION</span>
                <span className="text-base font-bold text-blue-400">4.8:1 ZSTD</span>
              </div>
            </div>
          </div>
        </section>

        {/* Catalog Tables Directory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers size={16} className="text-blue-400" /> Managed Lakehouse Catalog ({filteredTables.length} Tables)
            </h3>
            <div className="flex gap-2">
              {['All', 'Iceberg', 'Delta', 'Hudi'].map(fmt => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                    selectedFormat === fmt
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredTables.map(tb => (
              <div
                key={tb.id}
                className="bg-[#0B0F19] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                        tb.tier === 'Gold'
                          ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                          : tb.tier === 'Silver'
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-orange-950 text-orange-400'
                      }`}
                    >
                      {tb.tier} TIER
                    </span>
                    <span className="text-slate-500">[{tb.format}]</span>
                    <h4 className="font-bold text-white text-sm">{tb.name}</h4>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-1">
                    Rows: <strong className="text-blue-300">{tb.rowCount}</strong> • Raw Size: <strong className="text-slate-200">{tb.sizeBytes}</strong> • Compacted: {tb.lastCompacted}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-bold">
                    SQL Query
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="data-enterprise" footerNote={"HydroLake Enterprise Data Platform • Open Table Format Standard • Theme: Data Enterprise"} />
    </div>
  );
};
