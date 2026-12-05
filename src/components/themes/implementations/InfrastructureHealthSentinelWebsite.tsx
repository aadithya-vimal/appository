'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Shield, Server, Activity, AlertTriangle, CheckCircle2, HeartPulse, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DaemonHeartbeat {
  name: string;
  host: string;
  uptime: string;
  lastPing: string;
  health: 'Healthy' | 'Degraded' | 'Unreachable';
}

const DAEMONS: DaemonHeartbeat[] = [
  { name: 'consul-agent.service', host: 'node-01.us-east.prod', uptime: '148d 12h', lastPing: '200ms ago', health: 'Healthy' },
  { name: 'vault-active-primary.service', host: 'node-02.us-east.prod', uptime: '89d 04h', lastPing: '150ms ago', health: 'Healthy' },
  { name: 'envoy-ingress-proxy.service', host: 'node-03.us-east.prod', uptime: '220d 18h', lastPing: '80ms ago', health: 'Healthy' },
  { name: 'redis-sentinel-quorum.service', host: 'node-04.us-east.prod', uptime: '412d 01h', lastPing: '120ms ago', health: 'Healthy' },
];

export const InfrastructureHealthSentinelWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#06080E] text-slate-200 font-mono selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="monitoring" isStandalone={isStandalone} />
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
              <span className="text-xl">🛡️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  SENTINEL UPTIME & HEARTBEAT WATCHDOG
                </h1>
                <p className="text-[10px] text-slate-500">Autonomous Quorum Consensus & Process Daemon Sentinel</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-500/30 font-bold flex items-center gap-1">
              <HeartPulse size={13} className="animate-pulse" /> All Daemons Operational
            </span>
          </div>
        </div>
      </header>

      {/* Main Monitoring Board */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <section className="bg-[#0B0F19] rounded-xl p-6 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Server size={16} className="text-emerald-400" /> Active Process Daemons ({DAEMONS.length})
            </h3>
            <span className="text-slate-500">ICMP / HTTP / TCP Keepalive checks active</span>
          </div>

          <div className="space-y-3">
            {DAEMONS.map(d => (
              <div
                key={d.name}
                className="bg-[#080B12] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <h4 className="font-bold text-white text-sm">{d.name}</h4>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Host: <strong className="text-slate-200">{d.host}</strong> • Uptime: {d.uptime} • Ping: {d.lastPing}
                  </p>
                </div>

                <div className="text-right">
                  <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-bold">
                    {d.health}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="monitoring" footerNote={"Sentinel Daemon Watchdog Engine • High Availability Failover • Theme: Monitoring"} />
    </div>
  );
};
