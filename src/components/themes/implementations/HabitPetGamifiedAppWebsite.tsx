'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Flame, Heart, Sparkles, Award, Plus, Trophy } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DailyHabit {
  id: string;
  title: string;
  category: string;
  xpReward: number;
  completed: boolean;
  iconEmoji: string;
}

const HABITS: DailyHabit[] = [
  { id: 'h1', title: 'Drink 2L Water with Lemon', category: 'Hydration', xpReward: 50, completed: true, iconEmoji: '💧' },
  { id: 'h2', title: '20-Min Morning Sunlight Walk', category: 'Fitness', xpReward: 80, completed: true, iconEmoji: '☀️' },
  { id: 'h3', title: 'Read 15 Pages of Book', category: 'Mindfulness', xpReward: 60, completed: false, iconEmoji: '📖' },
  { id: 'h4', title: '10-Min Evening Stretch', category: 'Mobility', xpReward: 40, completed: false, iconEmoji: '🧘' },
];

export const HabitPetGamifiedAppWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [habitList, setHabitList] = useState<DailyHabit[]>(HABITS);
  const [petLevel, setPetLevel] = useState(14);
  const [streakDays, setStreakDays] = useState(21);
  const [petHappy, setPetHappy] = useState(true);

  const toggleHabit = (id: string) => {
    setHabitList(prev =>
      prev.map(h => (h.id === id ? { ...h, completed: !h.completed } : h))
    );
  };

  const completedCount = habitList.filter(h => h.completed).length;

  return (
    <div className="relative min-h-screen bg-teal-50/70 text-slate-800 font-sans selection:bg-teal-200 overflow-x-clip">
      <ThemeNavbar slug="consumer-app" isStandalone={isStandalone} />
      <div id="hero">
      {/* Mobile Consumer App Top Bar */}
      <header className=" bg-white/90 backdrop-blur-md border-b border-teal-100 px-6 py-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-100/80 hover:bg-teal-200 text-teal-900 font-bold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <div>
                <h1 className="text-base font-black text-teal-950 tracking-tight">HABITBUDDY</h1>
                <p className="text-[11px] text-teal-600 font-semibold">Your Daily Wellness Pet Companion</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-black">
              <Flame size={14} className="text-orange-500 fill-orange-500" />
              <span>{streakDays} Day Streak</span>
            </div>
            <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-teal-600 text-white text-xs font-black">
              <Trophy size={14} />
              <span>Lv. {petLevel}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Consumer App Feed */}
      <main className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Active Virtual Pet Card */}
        <section className="bg-gradient-to-br from-teal-400 via-emerald-300 to-cyan-300 rounded-3xl p-8 border border-teal-200 shadow-md flex flex-col md:flex-row items-center justify-between gap-6 text-slate-900">
          <div className="space-y-3 text-center md:text-left">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-teal-900 text-xs font-black shadow-xs">
              <Sparkles size={13} className="text-amber-500" /> Sproutling is thriving today!
            </span>
            <h2 className="text-3xl font-black text-slate-950">
              {completedCount === habitList.length ? 'All daily goals achieved! 🌟' : `${completedCount}/${habitList.length} Habits Done`}
            </h2>
            <p className="text-xs text-teal-950 font-semibold max-w-sm">
              Complete your remaining habits to nourish Sproutling and unlock the Cosmic Garden theme!
            </p>
          </div>

          <div className="bg-white/90 rounded-3xl p-6 shadow-sm border border-white text-center space-y-2 min-w-[180px]">
            <div
              onClick={() => setPetHappy(!petHappy)}
              className="text-6xl cursor-pointer hover:scale-110 transition-transform select-none"
            >
              {petHappy ? '🦖✨' : '🦖💤'}
            </div>
            <p className="text-xs font-black text-teal-900">Sproutling the Dino</p>
            <p className="text-[11px] text-teal-600 font-bold">Happiness: 98%</p>
          </div>
        </section>

        {/* Daily Routine Checklists */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-teal-600" /> Today's Routine
            </h3>
            <span className="text-xs text-teal-700 font-bold">{completedCount} of {habitList.length} completed</span>
          </div>

          <div className="space-y-3">
            {habitList.map(h => (
              <div
                key={h.id}
                onClick={() => toggleHabit(h.id)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                  h.completed
                    ? 'bg-teal-50/80 border-teal-300 text-teal-950'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-teal-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{h.iconEmoji}</div>
                  <div>
                    <h4 className={`text-sm font-bold ${h.completed ? 'line-through text-teal-800' : ''}`}>
                      {h.title}
                    </h4>
                    <span className="text-[11px] font-semibold text-slate-400">{h.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-teal-600 bg-teal-100/60 px-2 py-0.5 rounded-full">
                    +{h.xpReward} XP
                  </span>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      h.completed ? 'bg-teal-500 border-teal-500 text-white' : 'border-slate-300'
                    }`}
                  >
                    {h.completed && <CheckCircle2 size={16} />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="consumer-app" footerNote={"HabitBuddy Inc. • Gamified Habit Building • Theme: Consumer App"} />
    </div>
  );
};
