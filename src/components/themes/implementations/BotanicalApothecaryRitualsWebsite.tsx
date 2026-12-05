'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Sparkles, Moon, Sun, Flower2, Heart, Droplet } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RitualItem {
  id: string;
  name: string;
  category: 'Morning Awakening' | 'Evening Rest' | 'Sensory Bath';
  botanicals: string[];
  duration: string;
  price: string;
  bgHue: string;
  emoji: string;
}

const RITUALS: RitualItem[] = [
  {
    id: 'r1',
    name: 'Wild Rose & Golden Jojoba Elixir',
    category: 'Morning Awakening',
    botanicals: ['Organic Damascus Rose', 'Cold-Pressed Jojoba', 'Sea Buckthorn'],
    duration: '10 min daily ritual',
    price: '$68',
    bgHue: 'bg-rose-50 border-rose-200 text-rose-950',
    emoji: '🌹✨',
  },
  {
    id: 'r2',
    name: 'Blue Chamomile & Clary Sage Mist',
    category: 'Evening Rest',
    botanicals: ['German Blue Chamomile', 'French Clary Sage', 'Himalayan Cedar'],
    duration: 'Pillow mist & meditation',
    price: '$44',
    bgHue: 'bg-indigo-50 border-indigo-200 text-indigo-950',
    emoji: '🌙🌿',
  },
  {
    id: 'r3',
    name: 'Mineral Rich Dead Sea Salt Soak',
    category: 'Sensory Bath',
    botanicals: ['Ancient Sea Crystals', 'Eucalyptus Leaf', 'Sweet Orange Blossom'],
    duration: '25 min immersion',
    price: '$52',
    bgHue: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    emoji: '🛁🌱',
  },
];

export const BotanicalApothecaryRitualsWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedRitualIndex, setSelectedRitualIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('All');

  const filteredRituals =
    activeTab === 'All' ? RITUALS : RITUALS.filter(r => r.category === activeTab);

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#2D2A26] font-serif selection:bg-[#EAE0D5] overflow-x-clip">
      <ThemeNavbar slug="lifestyle" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8E2D9] px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE9DF] hover:bg-[#E4DCD0] text-[#4A443E] font-sans font-medium text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">🌿</span>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-[#2D2A26]">
                  AURA & BOTANICA
                </h1>
                <p className="text-xs font-sans text-[#8C827A]">Holistic Herbal Apothecary & Mindful Daily Rituals</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 font-sans text-xs text-[#8C827A]">
            <span>Small-Batch • Organic • Hand-Harvested</span>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12 font-sans">
        {/* Banner */}
        <section className="bg-gradient-to-br from-[#F5EFE6] via-[#EFE8DC] to-[#F7F2E8] rounded-3xl p-8 md:p-14 border border-[#E2D8CA] shadow-xs space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E5A44] bg-[#E5DACE] px-3 py-1 rounded-full w-fit">
            <Flower2 size={13} /> The Art of Slow Living
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#2D2A26] leading-tight max-w-2xl font-light">
            Reconnect with nature through intentional daily botanical rituals.
          </h2>
          <p className="text-sm text-[#5C534A] max-w-xl leading-relaxed">
            Formulated from biodynamically grown medicinal plants, cold-pressed seed oils, and restorative aromatherapeutic essences.
          </p>
        </section>

        {/* Categories Tab */}
        <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4">
          <div className="flex gap-2">
            {['All', 'Morning Awakening', 'Evening Rest', 'Sensory Bath'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-[#2D2A26] text-white'
                    : 'bg-[#EFE9DF] text-[#5C534A] hover:bg-[#E4DCD0]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Rituals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredRituals.map((ritual, idx) => (
            <div
              key={ritual.id}
              className={`rounded-3xl p-8 border ${ritual.bgHue} shadow-xs flex flex-col justify-between space-y-6`}
            >
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-4xl">{ritual.emoji}</span>
                  <span className="text-xs font-semibold bg-white/80 px-2.5 py-1 rounded-full text-[#4A443E]">
                    {ritual.duration}
                  </span>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#2D2A26] mt-4">{ritual.name}</h3>
                <p className="text-xs text-[#8C827A] mt-1">{ritual.category}</p>

                <div className="mt-4 pt-3 border-t border-black/10 space-y-1">
                  <p className="text-xs font-semibold text-[#5C534A]">Key Botanicals:</p>
                  <ul className="text-xs text-[#6E645B] space-y-0.5">
                    {ritual.botanicals.map(b => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-black/10">
                <span className="text-lg font-serif font-bold text-[#2D2A26]">{ritual.price}</span>
                <button className="px-4 py-2 rounded-full bg-[#2D2A26] text-white text-xs font-medium hover:bg-[#4A443E] transition-colors">
                  Add to Ritual
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="lifestyle" footerNote={"Aura & Botanica • Mindful Living & Earth Stewardship • Theme: Lifestyle"} />
    </div>
  );
};
