'use client';

import React, { useState, useEffect } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Play, Pause, RotateCcw, Volume2, CheckCircle2, Circle, Flame, Sparkles, Music, Coffee } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface StudyTask {
  id: string;
  text: string;
  pomodorosEstimated: number;
  pomodorosDone: number;
  completed: boolean;
}

const INITIAL_TASKS: StudyTask[] = [
  { id: '1', text: 'Review Linear Algebra: Eigenvalues and SVD decomposition', pomodorosEstimated: 3, pomodorosDone: 2, completed: false },
  { id: '2', text: 'Complete Problem Set 4: Differential Geometry proofs', pomodorosEstimated: 2, pomodorosDone: 1, completed: false },
  { id: '3', text: 'Annotate Chapter 8: Organic Chemistry Reaction Mechanisms', pomodorosEstimated: 2, pomodorosDone: 2, completed: true },
];

export const PomodoroFocusedStudySpaceWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundscape, setSoundscape] = useState<string>('Gentle Rain & Lo-Fi');
  const [tasks, setTasks] = useState<StudyTask[]>(INITIAL_TASKS);
  const [newTaskText, setNewTaskText] = useState<string>('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => setSecondsLeft((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainderSecs.toString().padStart(2, '0')}`;
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), text: newTaskText.trim(), pomodorosEstimated: 2, pomodorosDone: 0, completed: false },
    ]);
    setNewTaskText('');
  };

  return (
    <div className="relative min-h-screen bg-[#0d1017] text-slate-200 font-sans selection:bg-rose-500 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="study" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Navigation */}
      <header className=" bg-[#151922]/95 backdrop-blur border-b border-rose-900/30 px-6 py-3.5">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400 text-xs font-semibold border border-rose-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-rose-950/40">
                <Coffee size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  FLOWSPACE DEEP STUDY SANCTUARY
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-700/50">
                    Pomodoro 25/5
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">Distraction-Free Focus Timer, Ambient Soundscapes & Task Flow</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-rose-400 bg-rose-950/60 px-3 py-1 rounded border border-rose-600/40 font-bold">
              <Flame size={14} className="text-orange-400" /> 8 Focus Cycles Completed
            </span>
          </div>
        </div>
      </header>

      {/* Main Focus Area */}
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Pomodoro Clock Display */}
          <div className="md:col-span-6 bg-[#131720] border border-rose-900/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-6 shadow-xl">
            <div className="flex items-center gap-2 bg-[#0d1017] p-1 rounded-xl border border-slate-800 text-xs font-semibold">
              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(25 * 60);
                }}
                className={`px-4 py-1.5 rounded-lg transition-colors ${
                  secondsLeft === 25 * 60 ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Focus (25m)
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(5 * 60);
                }}
                className={`px-4 py-1.5 rounded-lg transition-colors ${
                  secondsLeft === 5 * 60 ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Short Break (5m)
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(15 * 60);
                }}
                className={`px-4 py-1.5 rounded-lg transition-colors ${
                  secondsLeft === 15 * 60 ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Long Break (15m)
              </button>
            </div>

            {/* Giant Timer */}
            <div className="font-mono text-7xl font-extrabold tracking-tight text-white select-none py-4">
              {formatTime(secondsLeft)}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`px-8 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all ${
                  isRunning
                    ? 'bg-amber-600 hover:bg-amber-500 text-slate-950'
                    : 'bg-rose-600 hover:bg-rose-500 text-white'
                }`}
              >
                {isRunning ? <Pause size={18} /> : <Play size={18} />}
                {isRunning ? 'Pause Session' : 'Start Focus'}
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setSecondsLeft(25 * 60);
                }}
                className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                <RotateCcw size={18} />
              </button>
            </div>

            {/* Soundscape Selector */}
            <div className="w-full pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Music size={14} className="text-rose-400" /> Soundscape:
              </span>
              <select
                value={soundscape}
                onChange={(e) => setSoundscape(e.target.value)}
                className="bg-[#0d1017] border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-rose-300 focus:outline-none focus:border-rose-500"
              >
                <option>Gentle Rain & Lo-Fi</option>
                <option>Oxford Library Ambience</option>
                <option>White Noise (Deep Focus)</option>
                <option>Binaural Alpha Waves (10 Hz)</option>
              </select>
            </div>
          </div>

          {/* Active Task Checklist */}
          <div className="md:col-span-6 bg-[#131720] border border-rose-900/30 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xl">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-white">Study Session Checklist</h3>
                <span className="text-xs font-mono text-rose-400">
                  {tasks.filter((t) => t.completed).length} of {tasks.length} done
                </span>
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      task.completed
                        ? 'bg-[#0d1017]/60 border-slate-800/50 text-slate-500 line-through'
                        : 'bg-[#0d1017] border-slate-800 text-slate-200 hover:border-rose-700/50'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5 text-rose-400">
                        {task.completed ? <CheckCircle2 size={16} className="text-emerald-400" /> : <Circle size={16} />}
                      </div>
                      <span className="text-xs font-medium leading-snug">{task.text}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 shrink-0">
                      🍅 {task.pomodorosDone}/{task.pomodorosEstimated}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Task Form */}
            <form onSubmit={addTask} className="pt-3 border-t border-slate-800 flex gap-2">
              <input
                type="text"
                placeholder="Add new study goal..."
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                className="flex-1 bg-[#0d1017] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold transition-colors"
              >
                Add
              </button>
            </form>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="study" />
    </div>
  );
};

export default PomodoroFocusedStudySpaceWebsite;
