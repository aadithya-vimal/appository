'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Shield, Sword, Sparkles, Heart, Zap, Award, UserCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RPGHero {
  id: string;
  name: string;
  classType: string;
  element: string;
  avatar: string;
  level: number;
  hp: number;
  mana: number;
  lore: string;
  skill: string;
  stats: { str: number; agi: number; int: number };
}

const HEROES: RPGHero[] = [
  {
    id: 'h1',
    name: 'Aurelia the Sunforged',
    classType: 'Solar Paladin',
    element: 'Holy Fire',
    avatar: '⚔️🧝‍♀️',
    level: 42,
    hp: 2850,
    mana: 1400,
    lore: 'Wielder of the Dawn Prism, sworn to protect the Citadel of Light from creeping void horrors.',
    skill: 'Supernova Shield (Blocks 80% incoming elemental damage)',
    stats: { str: 88, agi: 45, int: 62 },
  },
  {
    id: 'h2',
    name: 'Kaelen Shadowveil',
    classType: 'Phantom Duelist',
    element: 'Eclipse Shadow',
    avatar: '🗡️🥷',
    level: 45,
    hp: 1950,
    mana: 2100,
    lore: 'A master of dimensional rifts who strikes from blind spots before slipping between seconds.',
    skill: 'Blink Flurry (Instant 5-strike critical combo)',
    stats: { str: 42, agi: 95, int: 70 },
  },
  {
    id: 'h3',
    name: 'Zephyr Stormcaller',
    classType: 'Tempest Mage',
    element: 'Arcane Lightning',
    avatar: '⚡🧙‍♂️',
    level: 40,
    hp: 1600,
    mana: 3400,
    lore: 'Channeled the heart of a maelstrom into an enchanted crystal staff atop the Wyrmspire.',
    skill: 'Chain Arcane Discharge (Jumps to 6 targets)',
    stats: { str: 30, agi: 55, int: 98 },
  },
];

export const CharacterDrivenGamingWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedHeroIndex, setSelectedHeroIndex] = useState(0);
  const [party, setParty] = useState<string[]>(['h1']);

  const activeHero = HEROES[selectedHeroIndex];

  const togglePartyMember = (id: string) => {
    setParty(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="character-driven" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-slate-900/90 backdrop-blur-md border-b border-amber-500/30 px-6 py-4 shadow-xl">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs border border-amber-500/30 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🛡️</span>
              <div>
                <h1 className="text-lg font-black tracking-wider text-white flex items-center gap-2">
                  CHRONICLES OF AETHEL
                </h1>
                <p className="text-xs text-amber-400 font-medium">Hero Roster & Character Personality Hub</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-800/80 px-3.5 py-1.5 rounded-xl border border-amber-500/40 text-xs font-bold text-amber-300">
              <UserCheck size={14} /> Party: {party.length}/3 Heroes
            </div>
          </div>
        </div>
      </header>

      {/* Main Hero Showcase */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Character Card Hero View */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 rounded-3xl p-8 md:p-12 border-2 border-amber-500/40 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative overflow-hidden">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-500/30">
                Level {activeHero.level} • {activeHero.classType}
              </span>
              <span className="text-xs text-indigo-300 font-semibold">{activeHero.element}</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              {activeHero.name}
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              {activeHero.lore}
            </p>

            <div className="bg-slate-900/90 rounded-2xl p-4 border border-amber-500/20 space-y-2 text-xs">
              <div className="flex justify-between font-bold">
                <span className="text-amber-400 flex items-center gap-1"><Zap size={14} /> Ultimate Ability</span>
              </div>
              <p className="text-slate-300">{activeHero.skill}</p>
            </div>

            {/* Vitals */}
            <div className={`grid gap-3 pt-2 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-rose-400 flex items-center gap-1 font-bold"><Heart size={12} /> HP</span>
                <span className="text-lg font-black text-white">{activeHero.hp}</span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                <span className="text-xs text-sky-400 flex items-center gap-1 font-bold"><Sparkles size={12} /> Mana</span>
                <span className="text-lg font-black text-white">{activeHero.mana}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => togglePartyMember(activeHero.id)}
                className={`px-6 py-2.5 rounded-xl font-black text-xs transition-all flex items-center gap-2 shadow-lg ${
                  party.includes(activeHero.id)
                    ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                    : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                }`}
              >
                <Shield size={14} /> {party.includes(activeHero.id) ? 'Recruited in Active Party' : 'Recruit to Vanguard'}
              </button>
            </div>
          </div>

          {/* Large Animated Avatar Stage */}
          <div className="flex flex-col items-center justify-center p-8 bg-slate-950/60 rounded-3xl border border-amber-500/30 text-center space-y-4">
            <div className="text-8xl hover:scale-110 transition-transform cursor-pointer drop-shadow-[0_10px_20px_rgba(245,158,11,0.2)]">
              {activeHero.avatar}
            </div>

            {/* Stat Bars */}
            <div className="w-full max-w-xs space-y-2 text-xs font-mono">
              <div className="flex justify-between text-amber-400">
                <span>STR</span> <span>{activeHero.stats.str}/100</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full" style={{ width: `${activeHero.stats.str}%` }} />
              </div>

              <div className="flex justify-between text-emerald-400">
                <span>AGI</span> <span>{activeHero.stats.agi}/100</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full" style={{ width: `${activeHero.stats.agi}%` }} />
              </div>

              <div className="flex justify-between text-sky-400">
                <span>INT</span> <span>{activeHero.stats.int}/100</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full" style={{ width: `${activeHero.stats.int}%` }} />
              </div>
            </div>
          </div>
        </section>

        {/* Hero Selector Roster */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-amber-400 flex items-center gap-2">
              <Sword size={18} /> Available Champions ({HEROES.length})
            </h3>
            <span className="text-xs text-slate-400">Select hero to view character matrix</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HEROES.map((hero, idx) => (
              <div
                key={hero.id}
                onClick={() => setSelectedHeroIndex(idx)}
                className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${
                  selectedHeroIndex === idx
                    ? 'bg-slate-900 border-amber-500 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="text-4xl mb-3">{hero.avatar}</div>
                <h4 className="text-base font-black text-white">{hero.name}</h4>
                <p className="text-xs text-amber-400 font-bold">{hero.classType}</p>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">{hero.lore}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="character-driven" footerNote={"Aethel Epic Lore & Character Narrative System • Theme: Character-Driven"} />
    </div>
  );
};
