'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Terminal, GitBranch, Cpu, Activity, Play, CheckCircle2, Copy, Check } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PipelineJob {
  id: string;
  name: string;
  branch: string;
  status: 'Passed' | 'Running' | 'Failed';
  duration: string;
  commitHash: string;
  triggeredBy: string;
}

const PIPELINES: PipelineJob[] = [
  { id: 'job-104', name: 'release/v4.18.0-canary', branch: 'main', status: 'Passed', duration: '1m 42s', commitHash: '8f92a01', triggeredBy: 'webhook:github' },
  { id: 'job-103', name: 'service-mesh-envoy-update', branch: 'feat/mesh-mtls', status: 'Running', duration: '48s', commitHash: 'c47b192', triggeredBy: 'dev:alex' },
  { id: 'job-102', name: 'database-migration-dry-run', branch: 'infra/postgres16', status: 'Passed', duration: '3m 15s', commitHash: 'e112d49', triggeredBy: 'cron:nightly' },
];

export const HyperScaleDevOpsPlatformWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [copiedKey, setCopiedKey] = useState(false);

  const copyApiKey = () => {
    navigator.clipboard?.writeText('api_live_994a_hyperscale_00192bc8');
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#0A0D14] text-slate-200 font-mono selection:bg-indigo-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="b2b-saas" isStandalone={isStandalone} />
      <div id="hero">
      {/* SaaS App Header */}
      <header className=" bg-[#0E121C] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-indigo-400 font-bold border border-indigo-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">⚡</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  HYPERSCALE CI/CD ENGINE
                </h1>
                <p className="text-[10px] text-slate-500">B2B Developer Infrastructure & Autonomous Cloud Pipelines</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={copyApiKey}
              className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            >
              {copiedKey ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span>{copiedKey ? 'API Key Copied!' : 'Copy API Secret'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Developer SaaS Dashboard */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Hero Pipeline Status */}
        <section className="bg-[#0E131F] rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-500/30">
                ACTIVE ORGANIZATIONAL SEATS: 142 / 200
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Global Pipeline Execution Mesh
              </h2>
              <p className="text-slate-400 text-xs">
                Zero-cold-start ephemeral runner containers spinning up across 18 regional data centers.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#121826] p-3 rounded border border-slate-800 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">BUILDS TODAY</span>
                <span className="text-base font-bold text-white">4,812</span>
              </div>
              <div className="bg-[#121826] p-3 rounded border border-slate-800 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">AVG DURATION</span>
                <span className="text-base font-bold text-emerald-400">1m 12s</span>
              </div>
            </div>
          </div>
        </section>

        {/* Live Pipeline Queue */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <GitBranch size={16} className="text-indigo-400" /> Active Pipeline Queue ({PIPELINES.length})
            </h3>
            <span className="text-slate-500">Autonomous self-triggering enabled</span>
          </div>

          <div className="space-y-3">
            {PIPELINES.map(job => (
              <div
                key={job.id}
                className="bg-[#0E131F] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      job.status === 'Passed' ? 'bg-emerald-400' : job.status === 'Running' ? 'bg-amber-400 animate-ping' : 'bg-rose-500'
                    }`}
                  />
                  <div>
                    <h4 className="font-bold text-white">{job.name}</h4>
                    <p className="text-slate-500 text-[11px]">
                      Branch: <span className="text-indigo-300">{job.branch}</span> • Commit: <span className="text-slate-400">{job.commitHash}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-slate-400">
                  <span>Trigger: <strong className="text-slate-300">{job.triggeredBy}</strong></span>
                  <span>Duration: <strong className="text-emerald-400">{job.duration}</strong></span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {job.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="b2b-saas" footerNote={"HyperScale DevOps Cloud • High-Concurrence B2B Automation Engine • Theme: B2B SaaS"} />
    </div>
  );
};
