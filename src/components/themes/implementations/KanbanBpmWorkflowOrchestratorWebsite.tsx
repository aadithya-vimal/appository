'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Workflow, GitCommit, CheckCircle2, Clock, Plus, Filter, Users } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface KanbanCard {
  id: string;
  title: string;
  assignee: string;
  stage: 'Backlog' | 'In Review' | 'Done';
  priority: 'High' | 'Medium' | 'Low';
}

const INITIAL_CARDS: KanbanCard[] = [
  { id: 'c1', title: 'Automated SOC2 Compliance Evidence Export', assignee: 'DevSecOps', stage: 'Done', priority: 'High' },
  { id: 'c2', title: 'Multi-Region Postgres Replica Failover Test', assignee: 'DBA Lead', stage: 'In Review', priority: 'High' },
  { id: 'c3', title: 'Customer Onboarding Flow Redesign A/B Test', assignee: 'Product UX', stage: 'Backlog', priority: 'Medium' },
];

export const KanbanBpmWorkflowOrchestratorWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_CARDS);

  const moveCard = (id: string, nextStage: 'Backlog' | 'In Review' | 'Done') => {
    setCards(prev =>
      prev.map(c => (c.id === id ? { ...c, stage: nextStage } : c))
    );
  };

  return (
    <div className="relative min-h-screen bg-[#0E121A] text-slate-200 font-sans selection:bg-cyan-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="workflow" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#131722] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🗂️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  NEXUS WORKFLOW KANBAN
                </h1>
                <p className="text-[10px] text-slate-500">Business Process Modeling & Kanban Sprint Orchestration</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-500/30 font-bold">
              Sprint 44: Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Kanban Board View */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(['Backlog', 'In Review', 'Done'] as const).map(stage => {
            const stageCards = cards.filter(c => c.stage === stage);
            return (
              <div key={stage} className="bg-[#131722] rounded-xl p-4 border border-slate-800 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    {stage} ({stageCards.length})
                  </h3>
                </div>

                <div className="space-y-3">
                  {stageCards.map(c => (
                    <div
                      key={c.id}
                      className="bg-[#181E2B] p-4 rounded-lg border border-slate-700/80 shadow-xs space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span
                          className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                            c.priority === 'High'
                              ? 'bg-rose-950 text-rose-300'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {c.priority} Priority
                        </span>
                        <span className="text-slate-500 text-[10px]">{c.assignee}</span>
                      </div>
                      <h4 className="font-semibold text-white text-xs">{c.title}</h4>

                      <div className="flex gap-1.5 pt-2 border-t border-slate-800">
                        {stage !== 'Backlog' && (
                          <button
                            onClick={() => moveCard(c.id, 'Backlog')}
                            className="px-2 py-1 rounded bg-slate-800 text-slate-400 hover:text-white text-[10px]"
                          >
                            ← Backlog
                          </button>
                        )}
                        {stage !== 'In Review' && (
                          <button
                            onClick={() => moveCard(c.id, 'In Review')}
                            className="px-2 py-1 rounded bg-slate-800 text-slate-400 hover:text-white text-[10px]"
                          >
                            Review
                          </button>
                        )}
                        {stage !== 'Done' && (
                          <button
                            onClick={() => moveCard(c.id, 'Done')}
                            className="px-2 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-900 text-[10px]"
                          >
                            Done →
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="workflow" footerNote={"Nexus Workflow BPM Engine • Theme: Workflow"} />
    </div>
  );
};
