'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Server, Activity, ShieldCheck, Cpu, HardDrive, Network, CheckCircle2 } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ClusterNode {
  id: string;
  region: string;
  status: 'Healthy' | 'Degraded' | 'Optimizing';
  latency: string;
  cpuLoad: number;
  memoryUsage: number;
}

const CLUSTERS: ClusterNode[] = [
  { id: 'node-us-east', region: 'US East (N. Virginia)', status: 'Healthy', latency: '12ms', cpuLoad: 34, memoryUsage: 58 },
  { id: 'node-eu-west', region: 'EU West (Frankfurt)', status: 'Healthy', latency: '18ms', cpuLoad: 42, memoryUsage: 64 },
  { id: 'node-ap-south', region: 'AP South (Tokyo)', status: 'Healthy', latency: '24ms', cpuLoad: 28, memoryUsage: 49 },
  { id: 'node-sa-east', region: 'SA East (São Paulo)', status: 'Healthy', latency: '36ms', cpuLoad: 39, memoryUsage: 52 },
];

export const CloudScaleEnterpriseInfrastructureWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeCluster, setActiveCluster] = useState<string>('node-us-east');

  return (
    <div className="relative min-h-screen bg-[#0B0F17] text-slate-200 font-mono selection:bg-cyan-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="enterprise" isStandalone={isStandalone} />
      <div id="hero">
      {/* Enterprise Infrastructure Header */}
      <header className=" bg-[#0E131F]/90 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold text-xs border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌐</span>
              <div>
                <h1 className="text-base font-bold tracking-wider text-white">
                  CLOUDSCALE ENTERPRISE CORE
                </h1>
                <p className="text-[11px] text-slate-400 font-sans">Multi-Region Hybrid Infrastructure & 99.999% SLA Control Plane</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30 font-bold">
              <CheckCircle2 size={13} /> SLA 99.999% Verified
            </span>
          </div>
        </div>
      </header>

      {/* Main Console */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Enterprise Dashboard Hero */}
        <section className="bg-gradient-to-br from-[#121826] via-[#0E1422] to-[#162032] rounded-2xl p-8 border border-slate-800 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-950/80 text-cyan-400 text-xs font-bold border border-cyan-500/30">
                <Network size={14} /> GLOBAL MESH ROUTING
              </span>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                Global Autonomous Infrastructure Fabric
              </h2>
              <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">
                Zero-trust packet verification, distributed consensus nodes, and automated multi-cloud failover running across 24 edge regions.
              </p>
            </div>

            <div className={`grid gap-3 w-full sm:min-w-[240px] ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
                <span className="text-[10px] text-slate-500 block">TOTAL TRAFFIC</span>
                <span className="text-lg font-bold text-cyan-400">4.82 Tbps</span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded border border-slate-800">
                <span className="text-[10px] text-slate-500 block">GLOBAL P99</span>
                <span className="text-lg font-bold text-emerald-400">14.2 ms</span>
              </div>
            </div>
          </div>
        </section>

        {/* Global Cluster Node Status */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Server size={18} className="text-cyan-400" /> Active Regional Clusters ({CLUSTERS.length})
            </h3>
            <span className="text-xs text-slate-500">Autonomous self-healing enabled</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CLUSTERS.map(cluster => (
              <div
                key={cluster.id}
                onClick={() => setActiveCluster(cluster.id)}
                className={`p-5 rounded-xl border cursor-pointer transition-all ${
                  activeCluster === cluster.id
                    ? 'bg-[#141C2E] border-cyan-500 shadow-lg shadow-cyan-500/10'
                    : 'bg-[#101624] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-white">{cluster.id}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                    {cluster.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-4">{cluster.region}</p>

                <div className="space-y-2 text-xs border-t border-slate-800/80 pt-3">
                  <div className="flex justify-between text-slate-400">
                    <span>CPU LOAD</span>
                    <span className="text-cyan-400 font-bold">{cluster.cpuLoad}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-cyan-400 h-full" style={{ width: `${cluster.cpuLoad}%` }} />
                  </div>

                  <div className="flex justify-between text-slate-400">
                    <span>MEMORY</span>
                    <span className="text-indigo-400 font-bold">{cluster.memoryUsage}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-indigo-400 h-full" style={{ width: `${cluster.memoryUsage}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="enterprise" footerNote={"CloudScale Global Enterprise Core • SOC2 / ISO 27001 Certified • Theme: Enterprise"} />
    </div>
  );
};
