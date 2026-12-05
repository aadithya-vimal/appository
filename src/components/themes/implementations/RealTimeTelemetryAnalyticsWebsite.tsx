'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Activity, Gauge, Server, Cpu, Radio, ShieldCheck, Zap } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MetricStream {
  id: string;
  streamName: string;
  ratePerSec: string;
  p99Latency: string;
  errorBudgetRemaining: string;
  status: 'Nominal' | 'Elevated' | 'Critical';
}

const STREAMS: MetricStream[] = [
  { id: 'st1', streamName: 'edge-auth-gateway.token_verification', ratePerSec: '42,900 req/s', p99Latency: '4.2 ms', errorBudgetRemaining: '99.98%', status: 'Nominal' },
  { id: 'st2', streamName: 'vector-search.ann_similarity_query', ratePerSec: '18,400 req/s', p99Latency: '12.8 ms', errorBudgetRemaining: '99.91%', status: 'Nominal' },
  { id: 'st3', streamName: 'payment-router.stripe_idempotency', ratePerSec: '2,850 req/s', p99Latency: '84.0 ms', errorBudgetRemaining: '99.99%', status: 'Nominal' },
];

export const RealTimeTelemetryAnalyticsWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeWindow, setActiveWindow] = useState<'1m' | '5m' | '1h' | '24h'>('5m');

  return (
    <div className="relative min-h-screen bg-[#070A0F] text-slate-200 font-mono selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="analytics" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0C1018] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">📈</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  CHRONOS TELEMETRY & METRICS STREAM
                </h1>
                <p className="text-[10px] text-slate-500">High-Resolution OpenTelemetry Ingestion & Anomaly Detection</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(['1m', '5m', '1h', '24h'] as const).map(w => (
              <button
                key={w}
                onClick={() => setActiveWindow(w)}
                className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                  activeWindow === w
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Analytics Dashboard */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Real-time Ingestion Stream Hero */}
        <section className="bg-[#0C111A] rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                GLOBAL INGESTION RATE: 1.48M EVENTS/SEC
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Real-Time Telemetry Pipeline
              </h2>
              <p className="text-slate-400 text-xs">
                Zero-loss distributed Kafka buffer partition balancing with clickhouse columnar indexing.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#101724] p-3 rounded border border-slate-800 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block">ACTIVE TRACES</span>
                <span className="text-base font-bold text-white">842,910</span>
              </div>
              <div className="bg-[#101724] p-3 rounded border border-slate-800 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block">GLOBAL ERROR RATE</span>
                <span className="text-base font-bold text-emerald-400">0.0014%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Live Metrics Streams */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity size={16} className="text-emerald-400" /> Monitored Production Services ({STREAMS.length})
            </h3>
            <span className="text-slate-500">Auto-refresh: 1s polling interval</span>
          </div>

          <div className="space-y-3">
            {STREAMS.map(s => (
              <div
                key={s.id}
                className="bg-[#0C111A] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <h4 className="font-bold text-white text-sm">{s.streamName}</h4>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-1">
                    Throughput: <strong className="text-emerald-300">{s.ratePerSec}</strong> • P99 Latency: <strong className="text-white">{s.p99Latency}</strong> • Error Budget: {s.errorBudgetRemaining}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-bold">
                    {s.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="analytics" footerNote={"Chronos Observability & Analytics Platform • Theme: Analytics"} />
    </div>
  );
};
