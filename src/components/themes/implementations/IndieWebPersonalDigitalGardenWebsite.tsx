'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Rss, Globe, Sparkles, Sprout, Compass, Bookmark, ExternalLink, Heart } from 'lucide-react';

interface GardenNote {
  slug: string;
  title: string;
  growthStage: '🌱 Seedling' | '🌿 Budding' | '🌲 Evergreen';
  lastTended: string;
  excerpt: string;
}

const NOTES: GardenNote[] = [
  { slug: 'posse-indieweb', title: 'Publish on Own Site, Syndicate Elsewhere (POSSE)', growthStage: '🌲 Evergreen', lastTended: 'August 2026', excerpt: 'Why centralizing our writing on our own domain and broadcasting outward via Webmentions and ActivityPub creates an enduring, sovereign personal web.' },
  { slug: 'local-first-software', title: 'Local-First Software & CRDT Architecture', growthStage: '🌿 Budding', lastTended: 'September 2026', excerpt: 'Exploring conflict-free replicated data types (CRDTs) to build collaborative apps where data remains locally owned on user devices.' },
  { slug: 'digital-gardens-vs-blogs', title: 'Digital Gardens as Topological Thinking Spaces', growthStage: '🌱 Seedling', lastTended: 'Just planted', excerpt: 'Shifting from chronological streams to hyperlinked topological networks of living, evolving thoughts.' },
];

export const IndieWebPersonalDigitalGardenWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  return (
    <div className="min-h-screen bg-[#f7f5ed] text-[#2c2b29] font-serif selection:bg-[#cde4ca]">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-[#f7f5ed]/95 backdrop-blur border-b border-[#ded9cb] px-8 py-4 font-sans">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/themes"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#e8e4d5] hover:bg-[#ded9cb] text-[#2c2b29] text-xs font-semibold transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-2">
              <span className="text-xl">🌱</span>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-[#2c2b29]">
                  AARON&apos;S INDIE DIGITAL GARDEN & HYPERTEXT SPACE
                </h1>
                <p className="text-[11px] text-[#6b6861]">Handcrafted HTML • No Tracking • Webmention Enabled • RSS</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button className="flex items-center gap-1 px-2.5 py-1 rounded bg-[#e8e4d5] text-[#2c2b29] font-mono hover:bg-[#ded9cb]">
              <Rss size={13} className="text-orange-600" /> RSS Feed
            </button>
          </div>
        </div>
      </header>

      {/* Main Digital Garden Notes */}
      <main className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        <div className="bg-[#ede8db] border border-[#d6cfbe] rounded-2xl p-6 space-y-2 font-sans text-xs">
          <div className="font-bold text-sm text-[#2c2b29]">Welcome to my digital garden 🌿</div>
          <p className="text-[#6b6861] leading-relaxed">
            Unlike a traditional chronological blog, this space contains living notes in various stages of growth (seedling, budding, evergreen). Ideas here are constantly pruned, cross-linked, and enriched.
          </p>
        </div>

        {/* Garden Notes List */}
        <section className="space-y-4">
          <h2 className="text-lg font-serif font-bold text-[#2c2b29]">Living Notes & Hypertext Threads</h2>

          <div className="space-y-4">
            {NOTES.map((note) => (
              <article
                key={note.slug}
                className="bg-white rounded-2xl border border-[#ded9cb] p-6 space-y-2.5 hover:border-[#96a894] transition-colors shadow-sm"
              >
                <div className="flex items-center justify-between font-sans text-xs">
                  <span className="font-medium text-[#495e46] bg-[#edf2ec] px-2.5 py-0.5 rounded-full">
                    {note.growthStage}
                  </span>
                  <span className="text-[#8c887f]">Tended: {note.lastTended}</span>
                </div>

                <h3 className="text-lg font-bold text-[#2c2b29] hover:text-[#495e46] cursor-pointer transition-colors leading-snug">
                  {note.title}
                </h3>

                <p className="text-sm text-[#595650] leading-relaxed font-sans">{note.excerpt}</p>

                <div className="pt-2 flex items-center gap-4 font-sans text-xs text-[#495e46] font-semibold">
                  <span className="hover:underline cursor-pointer">Read Full Note ➔</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 88x31 Web Badge Footer */}
        <footer className="pt-6 border-t border-[#ded9cb] font-sans text-xs text-[#8c887f] text-center space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="px-2 py-1 bg-[#2c2b29] text-white font-mono text-[10px] font-bold">W3C HTML5</span>
            <span className="px-2 py-1 bg-[#495e46] text-white font-mono text-[10px] font-bold">INDIEWEB</span>
            <span className="px-2 py-1 bg-orange-700 text-white font-mono text-[10px] font-bold">RSS 2.0</span>
          </div>
          <p>Hosted on a personal home server • Powered by open protocols</p>
        </footer>
      </main>
    </div>
  );
};

export default IndieWebPersonalDigitalGardenWebsite;
