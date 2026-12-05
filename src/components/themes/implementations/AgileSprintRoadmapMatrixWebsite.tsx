'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Target, Calendar, CheckSquare, Layers, Clock, Users, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RoadmapEpic {
  id: string;
  epicName: string;
  quarter: 'Q4 2026' | 'Q1 2027' | 'Q2 2027';
  progress: number;
  owner: string;
  category: 'Platform' | 'Core UX' | 'Enterprise Security';
}

const EPICS: RoadmapEpic[] = [
  { id: 'ep1', epicName: 'Autonomous Disaster Recovery Failover', quarter: 'Q4 2026', progress: 85, owner: 'Infra Core', category: 'Platform' },
  { id: 'ep2', epicName: 'Biometric Passkey Mobile WebAuthn', quarter: 'Q1 2027', progress: 40, owner: 'Auth Squad', category: 'Enterprise Security' },
  { id: 'ep3', epicName: 'AI Multi-Agent Code Generation Sandbox', quarter: 'Q2 2027', progress: 15, owner: 'AI Labs', category: 'Core UX' },
];

export const AgileSprintRoadmapMatrixWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedQuarter, setSelectedQuarter] = useState<string>('All');

  const filteredEpics =
    selectedQuarter === 'All' ? EPICS : EPICS.filter(e => e.quarter === selectedQuarter);

  return (
    <div className="relative min-h-screen bg-[#0C1017] text-slate-200 font-sans selection:bg-blue-600 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="project-management" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#111722] border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 font-semibold text-xs border border-blue-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎯</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  PRODUCT ROADMAP MATRIX
                </h1>
                <p className="text-[11px] text-slate-400">Quarterly Strategic Epics & Engineering Velocity Tracking</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-500/30 font-bold">
              Release Train: v5.0 Master
            </span>
          </div>
        </div>
      </header>

      {/* Main Roadmap Matrix */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-white">Strategic Engineering Horizons</h2>
            <p className="text-slate-400 text-xs">Targeted feature delivery by calendar release window</p>
          </div>
          <div className="flex gap-2">
            {['All', 'Q4 2026', 'Q1 2027', 'Q2 2027'].map(q => (
              <button
                key={q}
                onClick={() => setSelectedQuarter(q)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedQuarter === q
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Epics Progress List */}
        <div className="space-y-4">
          {filteredEpics.map(epic => (
            <div key={epic.id} className="bg-[#111722] p-6 rounded-xl border border-slate-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold uppercase text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded border border-blue-500/30">
                    {epic.quarter}
                  </span>
                  <h3 className="text-base font-bold text-white">{epic.epicName}</h3>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>Owner: <strong className="text-slate-200">{epic.owner}</strong></span>
                  <span className="text-blue-400 font-mono font-bold">{epic.progress}% Completed</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full transition-all" style={{ width: `${epic.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="project-management" footerNote={"Agile Sprint Matrix & Product Delivery Platform • Theme: Project Management"} />
    </div>
  );
};
