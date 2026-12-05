'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Flame, Trophy, CheckCircle, Brain, Target, Play, ChevronRight } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SkillNode {
  id: string;
  name: string;
  category: string;
  masteryPercent: number;
  streakDays: number;
  status: 'Mastered' | 'In Progress' | 'Up Next';
}

const SKILL_NODES: SkillNode[] = [
  { id: 'SKILL-01', name: 'Asynchronous Concurrency & Async/Await', category: 'Core JavaScript / TypeScript', masteryPercent: 94, streakDays: 12, status: 'Mastered' },
  { id: 'SKILL-02', name: 'Memory Allocations & Garbage Collection Internals', category: 'Systems Performance', masteryPercent: 78, streakDays: 5, status: 'In Progress' },
  { id: 'SKILL-03', name: 'Distributed Consensus (Raft & Paxos)', category: 'Backend Systems Architecture', masteryPercent: 42, streakDays: 2, status: 'In Progress' },
  { id: 'SKILL-04', name: 'Zero-Knowledge Proofs & zk-SNARKs', category: 'Applied Cryptography', masteryPercent: 10, streakDays: 0, status: 'Up Next' },
];

export const AdaptiveLearningPlatformWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILL_NODES[1]);

  return (
    <div className="relative min-h-screen bg-[#0b0c16] text-slate-100 font-sans selection:bg-purple-500 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="learning-platform" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#121324]/95 backdrop-blur border-b border-purple-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-950/80 hover:bg-purple-900 text-purple-300 text-xs font-semibold border border-purple-600/30 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-950/50">
                <Brain size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  NEURONPATH ADAPTIVE MASTERY ENGINE
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-700/50">
                    Spaced Repetition
                  </span>
                </h1>
                <p className="text-[11px] text-purple-300/70">Personalized Knowledge Graph & Cognitive Skill Vectorization</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-amber-400 bg-amber-950/60 px-3 py-1 rounded border border-amber-600/40 font-bold">
              <Flame size={14} className="text-orange-400" /> 14-Day Streak
            </span>
            <span className="flex items-center gap-1.5 text-purple-300 bg-purple-950/60 px-3 py-1 rounded border border-purple-600/40">
              <Trophy size={14} className="text-yellow-400" /> 2,840 XP
            </span>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Skill Graph Overview */}
        <section className="bg-gradient-to-r from-[#171530] via-[#121124] to-[#0d0c18] border border-purple-900/40 rounded-2xl p-8 relative overflow-hidden shadow-xl">
          <div className="max-w-3xl space-y-3 relative z-10">
            <span className="text-xs font-mono uppercase text-purple-400 bg-purple-950/80 px-3 py-1 rounded-full border border-purple-600/40">
              Next Recommended Adaptive Drill
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Memory Profiling in V8 Heap Snapshots
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Based on your previous error patterns in closures and event emitter leaks, your spaced repetition algorithm has synthesized a 5-minute interactive debugging exercise.
            </p>
            <div className="pt-2">
              <button className="px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-purple-950/50">
                <Play size={14} /> Start Adaptive Drill (5 min)
              </button>
            </div>
          </div>
        </section>

        {/* Skill Mastery Graph Matrix */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#121324] border border-purple-900/40 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-purple-950 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">Your Skill Graph Curriculum</h3>
                <p className="text-xs text-slate-400">Mastery progression computed via Bayesian Knowledge Tracing</p>
              </div>
            </div>

            <div className="space-y-3">
              {SKILL_NODES.map((skill) => (
                <div
                  key={skill.id}
                  onClick={() => setActiveSkill(skill)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    activeSkill.id === skill.id
                      ? 'bg-purple-950/60 border-purple-500 text-white shadow-md'
                      : 'bg-[#0c0d18] border-purple-950 text-slate-300 hover:border-purple-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{skill.name}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        skill.status === 'Mastered'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : skill.status === 'In Progress'
                          ? 'bg-purple-950 text-purple-300 border border-purple-800'
                          : 'bg-slate-900 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {skill.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 mt-1">{skill.category}</div>

                  <div className="mt-3 space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Mastery Level</span>
                      <span className="text-purple-300 font-bold">{skill.masteryPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full"
                        style={{ width: `${skill.masteryPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Skill Inspector */}
          <div className="bg-[#121324] border border-purple-900/40 rounded-xl p-6 space-y-4">
            <div className="border-b border-purple-950 pb-3">
              <span className="text-[10px] font-mono text-purple-400 uppercase font-bold">Node Inspector</span>
              <h4 className="text-base font-bold text-white mt-1">{activeSkill.name}</h4>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-[#0c0d18] p-3 rounded-lg border border-purple-950 space-y-1">
                <div className="text-slate-400">Spaced Repetition Retention</div>
                <div className="text-xl font-bold text-emerald-400 font-mono">92.4% Probability</div>
              </div>

              <div className="bg-[#0c0d18] p-3 rounded-lg border border-purple-950 space-y-1">
                <div className="text-slate-400">Drill History</div>
                <div className="text-sm font-bold text-white">{activeSkill.streakDays} Consecutive Sessions</div>
              </div>

              <button className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold transition-colors">
                Launch Diagnostic Test
              </button>
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="learning-platform" />
    </div>
  );
};

export default AdaptiveLearningPlatformWebsite;
