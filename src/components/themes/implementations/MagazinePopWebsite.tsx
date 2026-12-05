"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Star, Sparkles, Heart, Music } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MagazinePopWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFF0F8] text-[#331122] font-sans selection:bg-[#FF3399] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="magazine-pop" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-10">
        {/* Magazine Cover Header */}
        <header className="border-4 border-[#FF3399] rounded-3xl bg-white p-8 sm:p-12 space-y-4 shadow-[10px_10px_0px_#FFB3DA] relative overflow-hidden">
          {/* Starburst badge */}
          <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-[#FFE600] border-2 border-black flex items-center justify-center text-black text-[9px] font-black text-center uppercase rotate-12 shadow-sm leading-tight p-2">
            FREE GIANT POSTER INSIDE!
          </div>

          <div className="flex justify-between items-center text-xs font-mono text-[#FF3399] uppercase tracking-[0.3em] font-black border-b-2 border-pink-100 pb-3">
            <span>SMASH HITS TEEN POP SPECIAL // ISSUE #240</span>
            <span>UK &amp; WORLDWIDE</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight bg-gradient-to-r from-[#FF007F] via-[#FF66CC] to-[#00D4FF] bg-clip-text text-transparent">
            Pop Idol Star!
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed font-bold">
            Glossy full-bleed photo spreads, neon starburst callouts, song lyric pullouts, behind-the-scenes tour gossip, and personality quizzes.
          </p>
        </header>

        {/* Magazine Features */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              feature: "EXCLUSIVE COVER STORY",
              title: "World Stadium Tour Secrets",
              desc: "What really happens backstage before the lights go down and 80,000 screaming fans sing every chorus?",
            },
            {
              feature: "POP QUIZ CHALLENGE",
              title: "Which Track Are You?",
              desc: "Answer 5 quick personality questions to discover your ultimate summer anthem and music video vibe.",
            },
            {
              feature: "SONG LYRICS SPECIAL",
              title: "Sing Along With Us",
              desc: "Complete lyrics with chord charts for every single currently climbing the national top 40 radio countdown.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border-2 border-[#FF3399] space-y-2 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-[10px] font-mono text-[#FF3399] font-black uppercase block">
                {item.feature}
              </span>
              <h3 className="text-xl font-black text-[#331122]">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="magazine-pop" footerNote={"ON SALE AT ALL NEWSAGENTS EVERY FORTNIGHT CIRCULATION: 850,000 COPIES"} />
    </div>
  );
};
