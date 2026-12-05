'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Layers, Workflow, CheckCircle, ShieldCheck, Zap, Database, Lock } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AutomationRule {
  id: string;
  name: string;
  trigger: string;
  action: string;
  invocationsToday: string;
  active: boolean;
}

const RULES: AutomationRule[] = [
  { id: 'rule-1', name: 'GDPR Data Subject Access Request Router', trigger: 'Inbound Webhook: /api/v1/privacy/dsar', action: 'Mask PII & Dispatch to Regional Compliance Vault', invocationsToday: '1,420', active: true },
  { id: 'rule-2', name: 'Cross-Tenant IAM Role Reconciliation', trigger: 'CRON: Every 15 Minutes', action: 'Validate Okta SAML Claims vs AWS IAM Boundaries', invocationsToday: '96', active: true },
  { id: 'rule-3', name: 'High-Value Invoice Payment Approval Gate', trigger: 'ERP Event: Invoice > $100k', action: 'Dual VP Signature Verification & Audit Log Append', invocationsToday: '48', active: true },
];

export const EnterpriseScaleWorkflowEngineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [ruleList, setRuleList] = useState<AutomationRule[]>(RULES);

  const toggleRule = (id: string) => {
    setRuleList(prev =>
      prev.map(r => (r.id === id ? { ...r, active: !r.active } : r))
    );
  };

  return (
    <div className="relative min-h-screen bg-[#090C12] text-slate-200 font-sans selection:bg-cyan-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="enterprise-saas" isStandalone={isStandalone} />
      <div id="hero">
      {/* SaaS Header */}
      <header className=" bg-[#0D111A] border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold text-xs border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  NEXUS ENTERPRISE WORKFLOW ENGINE
                </h1>
                <p className="text-xs text-slate-400">Mission-Critical Business Logic & Event-Driven Process Orchestration</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono">
              <Lock size={13} className="text-cyan-400" /> SOC2 Type II Certified
            </span>
          </div>
        </div>
      </header>

      {/* Main SaaS Platform View */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Enterprise Hero Banner */}
        <section className="bg-gradient-to-r from-[#111622] via-[#0E121B] to-[#151C2A] rounded-2xl p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-cyan-950/80 text-cyan-400 text-xs font-bold border border-cyan-500/30">
                <Workflow size={14} /> EVENT-DRIVEN CORE
              </span>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                High-throughput enterprise state machine.
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Execute millions of complex business transactions with idempotent replay guarantees, distributed locks, and verifiable cryptographic audit trails.
              </p>
            </div>

            <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-2 w-full sm:min-w-[220px]">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">MONTHLY TRANSACTIONS</span>
              <p className="text-2xl font-bold font-mono text-cyan-400">428,914,022</p>
              <span className="text-xs text-emerald-400">99.999% Execution Success</span>
            </div>
          </div>
        </section>

        {/* Active Rules Directory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap size={18} className="text-cyan-400" /> Active Enterprise Workflows ({ruleList.length})
            </h3>
            <span className="text-xs text-slate-500">Sub-second execution latencies</span>
          </div>

          <div className="space-y-3">
            {ruleList.map(rule => (
              <div
                key={rule.id}
                className="bg-[#0E121B] rounded-xl p-5 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-slate-700 transition-colors"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        rule.active ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {rule.active ? 'ACTIVE' : 'PAUSED'}
                    </span>
                    <h4 className="text-sm font-bold text-white">{rule.name}</h4>
                  </div>
                  <p className="text-xs font-mono text-slate-400">Trigger: {rule.trigger}</p>
                  <p className="text-xs text-slate-300">Action: {rule.action}</p>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                  <span>Today: <strong className="text-cyan-400">{rule.invocationsToday}</strong></span>
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`px-3 py-1.5 rounded text-xs font-sans font-semibold transition-colors ${
                      rule.active ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-cyan-500 text-black font-bold hover:bg-cyan-400'
                    }`}
                  >
                    {rule.active ? 'Pause Rule' : 'Activate Rule'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="enterprise-saas" footerNote={"Nexus Enterprise SaaS Systems • Enterprise Cloud Agreement v4.0 • Theme: Enterprise SaaS"} />
    </div>
  );
};
