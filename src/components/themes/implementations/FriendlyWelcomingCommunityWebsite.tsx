'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import {
  ArrowLeft,
  Heart,
  Users,
  MessageCircle,
  Coffee,
  Sun,
  Smile,
  HandMetal,
  CheckCircle2,
  Sparkles,
  Send,
} from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NeighborStory {
  id: string;
  name: string;
  avatar: string;
  role: string;
  message: string;
  likes: number;
  tags: string[];
}

const INITIAL_STORIES: NeighborStory[] = [
  {
    id: 's1',
    name: 'Maya Lin',
    avatar: '🌸',
    role: 'Community Gardener',
    message: 'We just harvested 40 lbs of heirloom tomatoes and herbs! Come by the corner allotment to pick up fresh bundles for tonight’s dinner.',
    likes: 24,
    tags: ['UrbanFarm', 'FreeHarvest', 'Neighbors'],
  },
  {
    id: 's2',
    name: 'Arthur Pendelton',
    avatar: '☕',
    role: 'Morning Walk Coordinator',
    message: 'Coffee meetup tomorrow at 8:00 AM by the park gazebo. First batch of cinnamon scones is on me!',
    likes: 31,
    tags: ['CoffeeClub', 'MorningWalk', 'AllWelcome'],
  },
  {
    id: 's3',
    name: 'Sam & Jamie',
    avatar: '🎨',
    role: 'Kids Craft Mentors',
    message: 'Thanks to everyone who joined our chalk mural yesterday! The whole sidewalk looks like an enchanted galaxy.',
    likes: 45,
    tags: ['StreetArt', 'Creativity', 'Kids'],
  },
];

export const FriendlyWelcomingCommunityWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [stories, setStories] = useState<NeighborStory[]>(INITIAL_STORIES);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [newNote, setNewNote] = useState('');

  const greetings = [
    'Welcome home, friend! ☀️',
    'So good to see you today! 💛',
    'You belong right here! 🏡',
    'Warm smiles & open doors! 🥐',
  ];

  const toggleLike = (id: string) => {
    setLikedMap(prev => {
      const nextLiked = !prev[id];
      setStories(sList =>
        sList.map(s => (s.id === id ? { ...s, likes: s.likes + (nextLiked ? 1 : -1) } : s))
      );
      return { ...prev, [id]: nextLiked };
    });
  };

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    const newEntry: NeighborStory = {
      id: 's-' + Date.now(),
      name: 'You (Kind Neighbor)',
      avatar: '🌻',
      role: 'Friendly Resident',
      message: newNote.trim(),
      likes: 1,
      tags: ['HelloNeighbor', 'GoodVibes'],
    };
    setStories([newEntry, ...stories]);
    setNewNote('');
  };

  return (
    <div className="relative min-h-screen bg-amber-50/70 text-amber-950 font-sans selection:bg-rose-200 selection:text-rose-900 overflow-x-clip">
      <ThemeNavbar slug="friendly" isStandalone={isStandalone} />
      <div id="hero">
      {/* Friendly Top Navigation */}
      <header className=" bg-white/90 backdrop-blur-md border-b border-amber-200/80 px-6 py-4 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs transition-colors"
            >
              <ArrowLeft size={14} /> Themes
            </Link>
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center text-xl shadow-inner">
                🏡
              </div>
              <div>
                <h1 className="text-lg font-black text-amber-900 tracking-tight flex items-center gap-2">
                  SunnySide Common
                </h1>
                <p className="text-xs text-amber-700 font-medium">Warm, Open & Welcoming Neighborhood Hub</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setGreetingIndex(prev => (prev + 1) % greetings.length)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold text-xs transition-transform active:scale-95"
          >
            <Sun size={15} className="text-amber-500 animate-spin" style={{ animationDuration: '8s' }} />
            <span>{greetings[greetingIndex]}</span>
          </button>
        </div>
      </header>

      {/* Main Friendly Content */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-10">
        {/* Warm Welcome Banner */}
        <section className="bg-gradient-to-br from-amber-100 via-rose-50 to-orange-100 rounded-3xl p-8 border border-amber-200 shadow-sm relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-amber-800 text-xs font-bold shadow-xs">
              <Smile size={14} className="text-amber-500" /> Come on in, pull up a chair
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-amber-950 leading-snug">
              Every stranger is just a friend you haven’t shared tea with yet.
            </h2>
            <p className="text-sm text-amber-800 font-normal leading-relaxed">
              SunnySide is a cozy collective where kindness is the currency. We share tools, bake bread for new arrivals, and take care of one another.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-200/70 px-3 py-1.5 rounded-full">
                <CheckCircle2 size={14} className="text-emerald-600" /> Always Free & Open
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-200/70 px-3 py-1.5 rounded-full">
                <Heart size={14} className="text-rose-500" /> Zero Judgement Zone
              </span>
            </div>
          </div>
        </section>

        {/* Community Board and Feed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Post Box & Daily Sunshine */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-amber-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-amber-950 flex items-center gap-2">
                <MessageCircle size={18} className="text-amber-600" /> Share a kind note
              </h3>
              <form onSubmit={handlePostNote} className="space-y-3">
                <textarea
                  value={newNote}
                  onChange={e => setNewNote(e.target.value)}
                  placeholder="Need a hand with groceries? Have spare lemons? Leave a warm note..."
                  rows={3}
                  className="w-full text-xs p-3 rounded-2xl bg-amber-50/50 border border-amber-200 focus:outline-none focus:ring-2 focus:ring-amber-400 placeholder:text-amber-400 text-amber-950 resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Send size={13} /> Post to Noticeboard
                </button>
              </form>
            </div>

            <div className="bg-orange-50 rounded-3xl p-6 border border-orange-200/80 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-orange-800 flex items-center gap-1.5">
                <Sparkles size={14} className="text-amber-500" /> Weekly Sunshine Stats
              </h4>
              <div className={`grid gap-3 pt-1 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
                <div className="bg-white rounded-2xl p-3 border border-orange-100 text-center">
                  <p className="text-2xl font-black text-amber-600">84</p>
                  <p className="text-[11px] font-medium text-amber-800">Warm Pies Shared</p>
                </div>
                <div className="bg-white rounded-2xl p-3 border border-orange-100 text-center">
                  <p className="text-2xl font-black text-rose-500">142</p>
                  <p className="text-[11px] font-medium text-amber-800">Friendly Hellos</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stories List */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-base font-bold text-amber-950 flex items-center gap-2">
                <Users size={18} className="text-rose-500" /> Neighborhood Voices
              </h3>
              <span className="text-xs text-amber-600">{stories.length} heartwarming posts</span>
            </div>

            <div className="space-y-4">
              {stories.map(story => (
                <div
                  key={story.id}
                  className="bg-white rounded-3xl p-6 border border-amber-200/70 shadow-xs hover:border-amber-300 transition-colors space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                        {story.avatar}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-amber-950">{story.name}</h4>
                        <p className="text-xs text-amber-600 font-medium">{story.role}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleLike(story.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                        likedMap[story.id]
                          ? 'bg-rose-100 text-rose-600 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
                      }`}
                    >
                      <Heart
                        size={14}
                        className={likedMap[story.id] ? 'fill-rose-500 text-rose-500' : ''}
                      />
                      <span>{story.likes}</span>
                    </button>
                  </div>

                  <p className="text-sm text-amber-900 leading-relaxed font-normal">{story.message}</p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {story.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-100"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Warm Footer */}
      </div>
      <ThemeEcosystemSuite slug="friendly" footerNote={"🌻 Built with warmth, hospitality & kindness for all humans. SunnySide Common • Theme: Friendly"} />
    </div>
  );
}
