"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Bot, Cpu, Terminal, Play, Pause, RefreshCw, CheckCircle2, AlertCircle, Layers } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MultiAgentOrchestrationConsoleEngineWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [swarmState, setSwarmState] = useState<'running' | 'paused'>('running');
  const [agents, setAgents] = useState([
    { name: 'Architect-Agent', status: 'Optimal', task: 'Synthesizing microservices schema', load: '68%' },
    { name: 'Security-Auditor', status: 'Optimal', task: 'Verifying TLS & SAML tokens', load: '42%' },
    { name: 'QA-Synthesizer', status: 'Running', task: 'Fuzzing 120 API endpoints', load: '89%' },
    { name: 'Data-Pipeline', status: 'Idle', task: 'Awaiting Kafka batch ingestion', load: '12%' }
  ]);

  return (
    <div className={`relative min-h-screen bg-[#0A0C10] text-[#D8DEE9] font-mono selection:bg-[#4C566A] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="agent-console" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-[#2E3440] bg-[#10131A] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#88C0D0] flex items-center justify-center text-[#2E3440] font-black">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-widest uppercase">AGENT_SWARM &bull; CONSOLE v4</h1>
            <p className="text-[10px] text-[#88C0D0]">Multi-Agent Orchestration &amp; Topology Mesh</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setSwarmState(s => s === 'running' ? 'paused' : 'running')}
            className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-1.5 transition-all ${swarmState === 'running' ? 'bg-[#A3BE8C] text-[#2E3440]' : 'bg-[#EBCB8B] text-[#2E3440]'}`}
          >
            {swarmState === 'running' ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {swarmState === 'running' ? 'PAUSE SWARM' : 'RESUME SWARM'}
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {agents.map((ag, idx) => (
            <div key={idx} className="bg-[#141822] border border-[#2E3440] rounded-xl p-5 space-y-3 shadow-lg">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white flex items-center gap-2">
                  <Bot className="w-4 h-4 text-[#88C0D0]" /> {ag.name}
                </span>
                <span className="text-[10px] bg-[#2E3440] px-2 py-0.5 rounded text-[#A3BE8C] font-bold">
                  {ag.status}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-sans">{ag.task}</p>
              <div className="flex justify-between items-center text-xs pt-2 border-t border-[#2E3440]/60">
                <span className="text-slate-500">Compute Load: {ag.load}</span>
                <span className="text-[#88C0D0]">Thread ID: #0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="agent-console" footerNote={"© 2026 Autonomous Agent Mesh Architecture · Distributed Consensus Protocol"} />
    </div>
  );
};

export default MultiAgentOrchestrationConsoleEngineWebsite;
