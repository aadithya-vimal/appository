'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Activity, GitCommit, Layers, Search, Filter, AlertCircle, CheckCircle2 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TraceSpan {
  id: string;
  service: string;
  operation: string;
  durationMs: number;
  offsetMs: number;
  statusCode: 'OK' | 'ERROR';
  tags: string;
}

const SPANS: TraceSpan[] = [
  { id: 'sp-1', service: 'ingress-gateway', operation: 'HTTP GET /checkout/process', durationMs: 142, offsetMs: 0, statusCode: 'OK', tags: 'http.status_code=200' },
  { id: 'sp-2', service: 'auth-service', operation: 'gRPC VerifyJwtToken', durationMs: 18, offsetMs: 8, statusCode: 'OK', tags: 'rpc.grpc.status_code=0' },
  { id: 'sp-3', service: 'inventory-service', operation: 'SQL SELECT item_stock FOR UPDATE', durationMs: 44, offsetMs: 32, statusCode: 'OK', tags: 'db.system=postgresql' },
  { id: 'sp-4', service: 'payment-gateway', operation: 'HTTP POST /v1/charges', durationMs: 65, offsetMs: 76, statusCode: 'OK', tags: 'net.peer.name=api.stripe.com' },
];

export const OpenTelemetryDistributedTracerWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#07090F] text-slate-200 font-mono selection:bg-indigo-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="observability" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0B0E17] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-400 font-bold border border-indigo-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔍</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  OTEL DISTRIBUTED TRACE EXPLORER
                </h1>
                <p className="text-[10px] text-slate-500">W3C TraceContext Propagation & Distributed Flame Waterfall</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-indigo-400 bg-indigo-950/60 px-2.5 py-1 rounded border border-indigo-500/30 font-bold">
              TraceID: 4bf92f3577b34da6a3ce929d0e0e4736
            </span>
          </div>
        </div>
      </header>

      {/* Main Trace Studio */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Flame Waterfall Canvas */}
        <section className="bg-[#0B0F19] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div>
              <span className="text-indigo-400 text-[10px] font-bold uppercase">Root Execution Span</span>
              <h3 className="text-base font-bold text-white mt-0.5">HTTP GET /checkout/process (Total: 142ms)</h3>
            </div>
            <span className="text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
              STATUS 200 OK
            </span>
          </div>

          {/* Span Bars Waterfall */}
          <div className="space-y-3 pt-2">
            {SPANS.map(span => {
              const leftPct = (span.offsetMs / 142) * 100;
              const widthPct = Math.max(5, (span.durationMs / 142) * 100);
              return (
                <div key={span.id} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-bold text-white">
                      <strong className="text-indigo-400">{span.service}</strong> :: {span.operation}
                    </span>
                    <span className="text-slate-400">{span.durationMs}ms</span>
                  </div>

                  {/* Relative Waterfall Bar */}
                  <div className="w-full bg-slate-900 h-4 rounded overflow-hidden relative border border-slate-800">
                    <div
                      className="bg-indigo-600 h-full rounded transition-all absolute top-0"
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 block">{span.tags}</span>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="observability" footerNote={"OpenTelemetry Collector • CNCF Observability Standard • Theme: Observability"} />
    </div>
  );
};
