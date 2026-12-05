"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Radio, 
  Sparkles, 
  Repeat, 
  Heart, 
  MessageSquare, 
  Share2, 
  ShieldCheck, 
  TrendingUp,
  Flame,
  Globe2,
  Bookmark
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SocialFeedProps {
  isStandalone?: boolean;
}

export const AlgorithmicCurationSocialFeedWebsite: React.FC<SocialFeedProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeAlgorithm, setActiveAlgorithm] = useState<"for-you" | "tech-alpha" | "generative">("tech-alpha");
  const [likes, setLikes] = useState<{ [key: number]: number }>({ 0: 482, 1: 1290, 2: 740 });

  const posts = [
    {
      author: "Dr. Diana Radcliffe",
      handle: "@diana_radcliffe",
      avatar: "DR",
      badge: "VERIFIED PROTOCOL",
      time: "14m",
      content: "The shift from deterministic databases to high-dimensional latent vector stores represents the single largest architectural transition in computer science since relational SQL.",
      tags: ["#VectorDB", "#AIArchitecture", "#Governance"],
      replies: 42,
      reposts: 128
    },
    {
      author: "Arthur Laurent",
      handle: "@arthur_laurent",
      avatar: "AL",
      badge: "STAFF DESIGN",
      time: "1h",
      content: "Finished our WebGPU fluid simulation prototype for variable typography. Fluid dynamics react to mouse drag momentum with zero frame drops at 144Hz. Open-sourcing next week.",
      tags: ["#CreativeCoding", "#WebGL", "#DesignSystems"],
      replies: 89,
      reposts: 340
    },
    {
      author: "Kinetix Audio Lab",
      handle: "@kinetix_sound",
      avatar: "KX",
      badge: "AUDIO ARTIST",
      time: "3h",
      content: "New 12-track LP 'Synaptic Void' is live. Recorded entirely on custom discrete analog Eurorack oscillators. Streaming now across all decentralized gateways.",
      tags: ["#ModularSynth", "#ElectronicMusic", "#Vinyl"],
      replies: 64,
      reposts: 215
    }
  ];

  const toggleLike = (index: number) => {
    setLikes(prev => ({
      ...prev,
      [index]: (prev[index] || 0) + 1
    }));
  };

  return (
    <div className={`relative min-h-screen bg-[#0d0f14] text-neutral-100 font-sans antialiased selection:bg-cyan-500 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="social-feed" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className="border-b border-neutral-800 bg-[#141824] px-6 py-3 flex flex-wrap gap-2 items-center justify-between backdrop-blur">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-cyan-500 text-black flex items-center justify-center font-bold">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              PULSE // DECENTRALIZED SOCIAL FEED
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">AT PROTOCOL • SOVEREIGN IDENTITY FEDERATION</p>
          </div>
        </div>

        {/* Algorithm Switcher */}
        <div className="flex items-center space-x-2 bg-neutral-900 border border-neutral-800 p-1 rounded-xl text-xs font-mono">
          {(["tech-alpha", "for-you", "generative"] as const).map(algo => (
            <button
              key={algo}
              onClick={() => setActiveAlgorithm(algo)}
              className={`px-3 py-1 rounded-lg text-xs font-bold uppercase transition-all ${
                activeAlgorithm === algo ? "bg-cyan-500 text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              {algo.replace("-", " ")}
            </button>
          ))}
        </div>
      </header>

      {/* Main Feed Stage */}
      <main className="max-w-3xl mx-auto p-4 sm:p-6 space-y-4">
        {posts.map((post, idx) => (
          <article key={idx} className="p-5 rounded-2xl border border-neutral-800 bg-[#141824] space-y-4 shadow-xl hover:border-neutral-700 transition-all">
            {/* Author Header */}
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <div className="h-9 w-9 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center font-bold text-neutral-200 text-xs">
                  {post.avatar}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-white">{post.author}</span>
                    <span className="text-[9px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800 font-bold">
                      {post.badge}
                    </span>
                  </div>
                  <span className="text-xs text-neutral-400 font-mono">{post.handle} • {post.time}</span>
                </div>
              </div>
            </div>

            {/* Post Content */}
            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-light">
              {post.content}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 text-xs font-mono text-cyan-400">
              {post.tags.map(tag => (
                <span key={tag} className="hover:underline cursor-pointer">{tag}</span>
              ))}
            </div>

            {/* Action Bar */}
            <div className="flex justify-between items-center pt-3 border-t border-neutral-800/80 text-xs font-mono text-neutral-400">
              <button className="flex items-center space-x-1.5 hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" />
                <span>{post.replies}</span>
              </button>
              <button className="flex items-center space-x-1.5 hover:text-emerald-400 transition-colors">
                <Repeat className="w-4 h-4" />
                <span>{post.reposts}</span>
              </button>
              <button 
                onClick={() => toggleLike(idx)}
                className="flex items-center space-x-1.5 hover:text-rose-500 transition-colors text-rose-400"
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{likes[idx]}</span>
              </button>
              <button className="flex items-center space-x-1.5 hover:text-white transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="social-feed" footerNote={"© 2026 PULSE PROTOCOL // DECENTRALIZED SOVEREIGN SOCIAL RUNTIME"} />
    </div>
  );
};
