'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, BookOpen, Feather, Sparkles, Heart, Eye } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface Artwork {
  id: string;
  title: string;
  client: string;
  medium: string;
  storySnippet: string;
  palette: string[];
  emoji: string;
}

const ARTWORKS: Artwork[] = [
  {
    id: 'a1',
    title: 'The Forest of Whispering Owls',
    client: 'The New Yorker Book Review',
    medium: 'Gouache, Ink & Colored Pencil on Arches Paper',
    storySnippet: 'An exploration of solitary night wanderers and the quiet wisdom of old-growth canopy trees.',
    palette: ['#2D4B39', '#C28D52', '#EAD8B7', '#1E232A'],
    emoji: '🦉🌲',
  },
  {
    id: 'a2',
    title: 'Morning Market in Lisbon',
    client: 'Monocle Travel Special',
    medium: 'Linocut Print with Hand-Painted Watercolors',
    storySnippet: 'Sun-drenched cobblestones, fresh sardines, and the aroma of roasted espresso in Alfama.',
    palette: ['#E07A5F', '#3D405B', '#81B29A', '#F2CC8F'],
    emoji: '🐟☕',
  },
  {
    id: 'a3',
    title: 'The Clockmaker of Prague',
    client: 'Folio Society Classic Tales',
    medium: 'Scratchboard with Acrylic Washes',
    storySnippet: 'Intricate gears, astronomical spheres, and a craftsman who believed time was an illusion.',
    palette: ['#4A3E3D', '#B38D4F', '#2C3539', '#DCD0C0'],
    emoji: '🕰️✨',
  },
];

export const HandCraftedEditorialIllustrationWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedArtIndex, setSelectedArtIndex] = useState(0);
  const [likes, setLikes] = useState<Record<string, number>>({ a1: 142, a2: 98, a3: 165 });

  const activeArt = ARTWORKS[selectedArtIndex];

  const toggleLike = (id: string) => {
    setLikes(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  return (
    <div className="relative min-h-screen bg-[#FBF7EE] text-[#2C2825] font-serif selection:bg-[#EAD8B7] overflow-x-clip">
      <ThemeNavbar slug="illustrative" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#FBF7EE]/90 backdrop-blur-md border-b border-[#E3D9C6] px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE7D5] hover:bg-[#E3D9C6] text-[#4A423B] font-sans font-medium text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Themes
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">✒️</span>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-[#2C2825]">
                  Elena Rostova Atelier
                </h1>
                <p className="text-xs text-[#8A7D71] font-sans">Handcrafted Editorial & Literary Illustration</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-sans text-[#8A7D71]">
            <span>London • Vienna</span>
          </div>
        </div>
      </header>

      {/* Main Studio View */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12 font-sans">
        {/* Spotlight Illustration Banner */}
        <section className="bg-[#F4EDE0] rounded-3xl p-8 md:p-12 border border-[#E3D9C6] shadow-xs grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A5A36] bg-[#EAE0CD] px-3 py-1 rounded-full w-fit">
              <Feather size={13} /> {activeArt.client}
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C2825] leading-tight">
              {activeArt.title}
            </h2>
            <p className="text-sm text-[#5C534B] leading-relaxed">
              {activeArt.storySnippet}
            </p>
            <p className="text-xs text-[#8A7D71] font-mono">Medium: {activeArt.medium}</p>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex gap-1.5">
                {activeArt.palette.map(c => (
                  <div key={c} style={{ backgroundColor: c }} className="w-5 h-5 rounded-full border border-black/10 shadow-2xs" />
                ))}
              </div>
              <button
                onClick={() => toggleLike(activeArt.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E3D9C6] text-xs font-bold text-[#8A5A36] hover:bg-[#FBF7EE] transition-colors"
              >
                <Heart size={14} className="fill-[#8A5A36] text-[#8A5A36]" />
                <span>{likes[activeArt.id] || 0}</span>
              </button>
            </div>
          </div>

          {/* Visual Showcase Box */}
          <div className="bg-[#FAF6F0] rounded-2xl p-10 border border-[#E3D9C6] shadow-inner flex flex-col items-center justify-center text-center space-y-4 min-h-[280px]">
            <div className="text-7xl hover:scale-110 transition-transform cursor-pointer">
              {activeArt.emoji}
            </div>
            <p className="text-xs text-[#8A7D71] italic font-serif max-w-xs">
              "Every brushstroke contains the grain of the paper and the breathe of the artist."
            </p>
          </div>
        </section>

        {/* Gallery Selection */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#2C2825] flex items-center gap-2">
              <BookOpen size={18} /> Selected Commissions & Portfolios
            </h3>
            <span className="text-xs text-[#8A7D71]">Click to view full project breakdown</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTWORKS.map((art, idx) => (
              <div
                key={art.id}
                onClick={() => setSelectedArtIndex(idx)}
                className={`p-6 rounded-2xl border cursor-pointer transition-all ${
                  selectedArtIndex === idx
                    ? 'bg-white border-[#8A5A36] shadow-md'
                    : 'bg-[#F4EDE0]/60 border-[#E3D9C6] hover:bg-white'
                }`}
              >
                <div className="text-4xl mb-3">{art.emoji}</div>
                <h4 className="text-base font-serif font-bold text-[#2C2825] mb-1">{art.title}</h4>
                <p className="text-xs text-[#8A5A36] font-medium mb-2">{art.client}</p>
                <p className="text-xs text-[#7A6E63] line-clamp-2 leading-relaxed">{art.storySnippet}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="illustrative" footerNote={"Tactile textures & literary storytelling • Theme: Illustrative"} />
    </div>
  );
};
