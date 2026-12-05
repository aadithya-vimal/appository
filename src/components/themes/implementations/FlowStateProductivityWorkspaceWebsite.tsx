'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Clock, Zap, Target, BookOpen, Sparkles, Moon, Sun } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FocusTask {
  id: string;
  title: string;
  timeEstimate: string;
  energyLevel: 'Deep Focus' | 'Quick Win' | 'Collaborative';
  completed: boolean;
}

const FOCUS_TASKS: FocusTask[] = [
  { id: 'ft1', title: 'Refactor Core Memory Cache Manager', timeEstimate: '45m', energyLevel: 'Deep Focus', completed: false },
  { id: 'ft2', title: 'Review PR #482 Architecture RFC', timeEstimate: '20m', energyLevel: 'Deep Focus', completed: true },
  { id: 'ft3', title: 'Reply to Quarterly Design Sprint Briefing', timeEstimate: '10m', energyLevel: 'Quick Win', completed: false },
];

export const FlowStateProductivityWorkspaceWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [tasks, setTasks] = useState<FocusTask[]>(FOCUS_TASKS);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerActive, setTimerActive] = useState(false);

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative min-h-screen bg-[#0F1117] text-slate-200 font-sans selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="productivity" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#141720]/90 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold text-xs border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white">
                  FLOWSTATE MINIMAL PRODUCTIVITY
                </h1>
                <p className="text-[11px] text-slate-400">Zero-Distraction Pomodoro Workspace & Deep Work Ledger</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/30 font-bold">
              Focus Mode: Engaged
            </span>
          </div>
        </div>
      </header>

      {/* Main Flow Studio */}
      <main className="max-w-4xl mx-auto px-6 py-10 space-y-10">
        {/* Pomodoro Timer Stage */}
        <section className="bg-gradient-to-br from-[#161B26] to-[#12151E] rounded-3xl p-8 border border-slate-800 shadow-2xl text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-bold border border-emerald-500/30">
            <Clock size={14} /> ACTIVE FOCUS SPRINT
          </div>

          <div className="text-6xl md:text-8xl font-black font-mono tracking-tight text-white select-none">
            {formatTime(timerSeconds)}
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={() => setTimerActive(!timerActive)}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs transition-all ${
                timerActive
                  ? 'bg-rose-500 hover:bg-rose-400 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              }`}
            >
              {timerActive ? 'Pause Interval' : 'Start Focus Block'}
            </button>
            <button
              onClick={() => setTimerSeconds(25 * 60)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
            >
              Reset 25m
            </button>
          </div>
        </section>

        {/* Focus Tasks List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Target size={18} className="text-emerald-400" /> Deep Work Queue
            </h3>
            <span className="text-xs text-slate-500 font-mono">
              {tasks.filter(t => t.completed).length}/{tasks.length} Completed
            </span>
          </div>

          <div className="space-y-3">
            {tasks.map(t => (
              <div
                key={t.id}
                onClick={() => toggleTask(t.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  t.completed
                    ? 'bg-[#12151E] border-slate-800 text-slate-500 line-through'
                    : 'bg-[#161B26] border-slate-700 text-slate-200 hover:border-emerald-500/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                      t.completed ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-slate-600'
                    }`}
                  >
                    {t.completed && <CheckCircle size={14} />}
                  </div>
                  <span className="text-sm font-semibold">{t.title}</span>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono">
                  <span className="text-slate-400">{t.timeEstimate}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      t.energyLevel === 'Deep Focus'
                        ? 'bg-purple-950 text-purple-300'
                        : 'bg-emerald-950 text-emerald-300'
                    }`}
                  >
                    {t.energyLevel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="productivity" footerNote={"FlowState Workspace • Distraction-Free Deep Productivity • Theme: Productivity"} />
    </div>
  );
};
