"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  MessageSquare, 
  ArrowUp, 
  Tag, 
  Clock, 
  CheckCircle, 
  Share2, 
  Sparkles,
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ForumProps {
  isStandalone?: boolean;
}

export const TechnicalArchitectureDiscourseForumWebsite: React.FC<ForumProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [votes, setVotes] = useState<{ [key: number]: number }>({ 0: 342, 1: 512, 2: 189 });

  const topics = [
    {
      id: "RFC-409",
      title: "RFC: Zero-Copy WebGPU Buffer Sharing Across SharedArrayBuffer WebWorkers",
      author: "d_thorne (Staff Eng)",
      category: "Protocols & Systems",
      time: "2h ago",
      commentsCount: 38,
      desc: "Proposal for standardized zero-copy memory transfers between isolated WebWorker threads and WebGPU compute pipelines without serializing ArrayBuffers.",
      tags: ["#WebGPU", "#WASM", "#Performance"]
    },
    {
      id: "RFC-410",
      title: "State of Differential Tree Reconciliation in Concurrent DOM Runtimes",
      author: "sato_k (Research)",
      category: "Compiler & Runtimes",
      time: "5h ago",
      commentsCount: 64,
      desc: "Benchmarking fiber reconciliation against algebraic effect systems for high-frequency 120 FPS data grid rendering.",
      tags: ["#React", "#VirtualDOM", "#Compilers"]
    },
    {
      id: "DISC-88",
      title: "Designing Non-Euclidean Spatial Navigation Paradigms for VisionOS & WebXR",
      author: "arthur_l (Designer)",
      category: "Spatial Architecture",
      time: "1d ago",
      commentsCount: 22,
      desc: "How do we preserve user spatial orientation when viewport matrices transition from planar projections to spherical geodesic manifolds?",
      tags: ["#WebXR", "#SpatialUI", "#HMI"]
    }
  ];

  const upvote = (index: number) => {
    setVotes(prev => ({
      ...prev,
      [index]: (prev[index] || 0) + 1
    }));
  };

  return (
    <div className={`relative min-h-screen bg-[#0d1017] text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="forum" isStandalone={isStandalone} />
      <div id="hero">
      {/* Forum Header */}
      <header className="border-b border-slate-800 bg-[#161b26] px-6 py-3 flex flex-wrap gap-2 items-center justify-between ">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-amber-500 text-black flex items-center justify-center font-bold text-sm">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              DISCOURSE.ARCH // TECHNICAL SYSTEMS FORUM
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">PEER DISCOURSE ON PROTOCOLS, RUNTIMES &amp; SPATIAL UI</p>
          </div>
        </div>

        <button className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase rounded-lg transition-all">
          NEW RFC THREAD
        </button>
      </header>

      {/* Main Forum Discussions */}
      <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-4">
        {topics.map((topic, idx) => (
          <div
            key={topic.id}
            className="p-5 rounded-xl border border-slate-800 bg-[#161b26] hover:border-slate-700 transition-all flex items-start space-x-4 shadow-lg"
          >
            {/* Upvote Button */}
            <button
              onClick={() => upvote(idx)}
              className="flex flex-col items-center justify-center p-2.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500 transition-all group shrink-0"
            >
              <ArrowUp className="w-4 h-4 text-slate-400 group-hover:text-amber-400" />
              <span className="font-mono text-xs font-bold text-white mt-1">{votes[idx]}</span>
            </button>

            {/* Thread Details */}
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="text-amber-400 font-bold">{topic.id}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-300 font-semibold">{topic.category}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">By {topic.author}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-500">{topic.time}</span>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                {topic.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                {topic.desc}
              </p>

              <div className="flex flex-wrap justify-between items-center pt-2 text-xs font-mono text-slate-400">
                <div className="flex gap-2 text-cyan-400">
                  {topic.tags.map(t => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="flex items-center space-x-1 text-slate-300">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{topic.commentsCount} Responses</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="forum" footerNote={"© 2026 DISCOURSE.ARCH // OPEN COLLABORATIVE ENGINEERING FOUNDATION"} />
    </div>
  );
};
