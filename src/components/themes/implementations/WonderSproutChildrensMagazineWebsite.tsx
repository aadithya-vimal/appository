'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, BookOpen, Star, Sun, Compass, Smile } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface StoryArticle {
  id: string;
  title: string;
  badge: string;
  author: string;
  readingMinutes: number;
  snippet: string;
  activityName: string;
  colorBg: string;
  borderColor: string;
  emoji: string;
}

const ARTICLES: StoryArticle[] = [
  {
    id: 'art1',
    title: 'How Honeybees Dance to Talk!',
    badge: 'Nature Detectives',
    author: 'Dr. Penelope Buzz',
    readingMinutes: 4,
    snippet: 'Did you know honeybees do a special figure-eight wiggle to tell their sisters exactly where the tastiest sunflowers are blooming?',
    activityName: 'Wiggle-Dance Puzzle',
    colorBg: 'bg-amber-100',
    borderColor: 'border-amber-300',
    emoji: '🐝🌻',
  },
  {
    id: 'art2',
    title: 'The Great Volcano That Made Islands',
    badge: 'Earth Science',
    author: 'Prof. Rocky Stone',
    readingMinutes: 5,
    snippet: 'Deep beneath the Pacific Ocean, glowing lava cooled slowly into black basalt rock and created homes for friendly sea turtles!',
    activityName: 'Make Your Own Playdough Island',
    colorBg: 'bg-rose-100',
    borderColor: 'border-rose-300',
    emoji: '🌋🐢',
  },
  {
    id: 'art3',
    title: 'Do Stars Sing in Outer Space?',
    badge: 'Cosmic Wonders',
    author: 'Astronaut Luna Vega',
    readingMinutes: 3,
    snippet: 'Radio telescopes can turn invisible cosmic waves into musical humming sounds! Listen to the chorus of giant pulsating pulsars.',
    activityName: 'Constellation Stencil Craft',
    colorBg: 'bg-indigo-100',
    borderColor: 'border-indigo-300',
    emoji: '🚀✨',
  },
];

export const WonderSproutChildrensMagazineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedStoryIndex, setSelectedStoryIndex] = useState(0);
  const [stickersEarned, setStickersEarned] = useState(5);

  const activeStory = ARTICLES[selectedStoryIndex];

  return (
    <div className="relative min-h-screen bg-sky-50 text-slate-900 font-sans selection:bg-amber-300 overflow-x-clip">
      <ThemeNavbar slug="children-s-editorial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-white/90 backdrop-blur-md border-b-4 border-amber-300 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-200 hover:bg-amber-300 text-amber-950 font-black text-xs border-2 border-amber-400 transition-all shadow-[0_3px_0_#d97706]"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🌱</span>
              <div>
                <h1 className="text-xl font-black text-emerald-600 tracking-tight flex items-center gap-2">
                  WONDER SPROUT <span className="text-xs bg-emerald-500 text-white px-2 py-0.5 rounded-full font-bold">Issue #42</span>
                </h1>
                <p className="text-xs font-bold text-amber-800">Monthly Illustrated Science & Nature Magazine for Curious Kids</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-amber-200 px-4 py-2 rounded-2xl border-2 border-amber-400 font-black text-xs text-amber-950 shadow-[0_3px_0_#d97706]">
            <Star size={16} className="text-amber-600 fill-amber-500" />
            <span>{stickersEarned} Star Badges</span>
          </div>
        </div>
      </header>

      {/* Main Magazine Layout */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Cover Feature Article */}
        <section className={`rounded-3xl p-8 md:p-12 border-4 ${activeStory.borderColor} ${activeStory.colorBg} shadow-[8px_8px_0_#0f172a] grid grid-cols-1 md:grid-cols-2 gap-8 items-center`}>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-white px-3 py-1 rounded-full text-xs font-black text-slate-800 border-2 border-slate-900 shadow-[2px_2px_0_#0f172a]">
                {activeStory.badge}
              </span>
              <span className="text-xs font-bold text-slate-600">{activeStory.readingMinutes} min read</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight">
              {activeStory.title}
            </h2>

            <p className="text-base text-slate-800 font-medium leading-relaxed">
              {activeStory.snippet}
            </p>

            <div className="p-4 rounded-2xl bg-white/80 border-2 border-slate-900 shadow-[3px_3px_0_#0f172a] space-y-1">
              <p className="text-xs font-black uppercase text-emerald-600 flex items-center gap-1">
                <Smile size={14} /> Hands-On Activity:
              </p>
              <p className="text-sm font-bold text-slate-900">{activeStory.activityName}</p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setStickersEarned(s => s + 1)}
                className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs border-2 border-slate-900 shadow-[4px_4px_0_#0f172a] active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
              >
                <Sparkles size={14} /> Finish Story & Claim Badge!
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-10 bg-white rounded-3xl border-4 border-slate-900 shadow-[6px_6px_0_#0f172a] text-center space-y-4">
            <div className="text-8xl hover:scale-110 transition-transform cursor-pointer">
              {activeStory.emoji}
            </div>
            <p className="text-xs font-black uppercase tracking-wider text-slate-500">
              Illustrated by {activeStory.author}
            </p>
          </div>
        </section>

        {/* Story Selector Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <BookOpen size={22} className="text-emerald-600" /> Explore All Stories in This Issue
            </h3>
            <span className="text-xs text-slate-500 font-bold">Pick a tale to read together</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES.map((art, idx) => (
              <div
                key={art.id}
                onClick={() => setSelectedStoryIndex(idx)}
                className={`p-6 rounded-3xl border-4 cursor-pointer transition-all ${
                  selectedStoryIndex === idx
                    ? `${art.colorBg} border-slate-900 shadow-[6px_6px_0_#0f172a]`
                    : 'bg-white border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="text-5xl mb-3">{art.emoji}</div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-white px-2 py-0.5 rounded-md border border-slate-300">
                  {art.badge}
                </span>
                <h4 className="text-base font-black text-slate-900 mt-2">{art.title}</h4>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 font-medium">{art.snippet}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="children-s-editorial" footerNote={"Wonder Sprout Children's Editorial • Certified Fun & Kid-Safe • Theme: Children's Editorial"} />
    </div>
  );
};
