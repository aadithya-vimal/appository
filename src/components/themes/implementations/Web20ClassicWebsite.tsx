"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, ThumbsUp, Tag, Share2 } from "lucide-react";

export const Web20ClassicWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [diggCount, setDiggCount] = useState(1428);

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-b from-[#D4ECF9] via-[#EAF4F9] to-[#FFFFFF] text-[#333333] font-sans selection:bg-[#FF8800] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-b from-[#FF9000] to-[#E06000] text-white text-[10px] uppercase tracking-wider font-bold shadow-md hover:brightness-110 border border-[#C04000]"
        >
          ← APPOSITORY // WEB2.0
        </a>
      )}

      {/* Beta ribbon top-right */}
      <div className="max-w-4xl mx-auto space-y-8 relative">
        <header className="p-8 sm:p-10 rounded-2xl bg-white border border-[#B8D7EB] shadow-[0_8px_20px_rgba(0,100,180,0.12)] space-y-4 relative overflow-hidden">
          <div className="absolute -right-12 top-6 bg-[#FF8800] text-white text-[10px] font-black uppercase tracking-widest px-14 py-1 rotate-45 shadow-md">
            BETA!
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl font-black text-[#105C9A] tracking-tight">digg-style //</span>
            <span className="text-xs bg-[#E2F0D9] text-[#2E7D32] px-2.5 py-1 rounded-full font-bold border border-[#A9D18E]">
              Web 2.0 Certified
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#154E7B]">
            Share What's New.
          </h1>

          <p className="text-xs sm:text-sm text-[#556677] max-w-xl leading-relaxed">
            Glossy gradient buttons, reflection floor shadows, user-generated social bookmarking, AJAX live voting without page reloads, and XML RSS feeds.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            {/* Classic Web 2.0 Glossy Pill Button */}
            <button
              onClick={() => setDiggCount(diggCount + 1)}
              className="px-6 py-3 rounded-full bg-gradient-to-b from-[#85C226] via-[#6FA81B] to-[#598913] text-white font-black text-xs uppercase tracking-wider shadow-[0_4px_8px_rgba(89,137,19,0.4)] border border-[#48700E] active:translate-y-0.5 hover:brightness-105 transition-all flex items-center gap-2"
            >
              <ThumbsUp className="w-4 h-4" />
              DIGG THIS! ({diggCount})
            </button>
            <button className="px-5 py-3 rounded-full bg-gradient-to-b from-[#F2F7FA] to-[#D9E6EF] text-[#224466] font-bold text-xs uppercase tracking-wider shadow border border-[#B0C8D8] hover:bg-white transition-all">
              DELICIOUS TAGS
            </button>
          </div>
        </header>

        {/* Stories list with Digg vote boxes */}
        <div className="space-y-4">
          {[
            { title: "Ajax: A New Approach to Web Applications (Jesse James Garrett)", votes: 3420, user: "kevinrose", comments: 142 },
            { title: "Flickr launches photostream with real-time tag clouds", votes: 2180, user: "caterina", comments: 89 },
            { title: "Why CSS rounded corners and drop shadows are the future of UI", votes: 1840, user: "zeldman", comments: 240 },
          ].map((story, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border border-[#CDE0ED] shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
            >
              {/* Digg number box */}
              <div className="bg-gradient-to-b from-[#F4F9FC] to-[#D8EAF4] border-2 border-[#A8C8DD] rounded-xl p-3 text-center min-w-16 shadow-inner">
                <span className="text-xl font-black text-[#154E7B] block">{story.votes}</span>
                <span className="text-[9px] font-bold uppercase text-[#447799]">DIGGS</span>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#105C9A] hover:underline cursor-pointer">
                  {story.title}
                </h3>
                <div className="text-xs text-neutral-400">
                  Submitted by <span className="text-[#E06000] font-bold">{story.user}</span> · {story.comments} comments · share via RSS
                </div>
              </div>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#CDE0ED] pt-6 flex flex-wrap justify-between text-xs text-neutral-400">
          <span>Copyright © 2006 Web 2.0 Era · All Rights Reserved</span>
          <span>Valid XHTML 1.0 Strict · Valid CSS 2.1</span>
        </footer>
      </div>
    </div>
  );
};
