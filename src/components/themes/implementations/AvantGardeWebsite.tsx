"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Eye, Crown } from "lucide-react";

export const AvantGardeWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0F0F12] text-[#FFFFFF] font-sans selection:bg-[#E01E5A] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#E01E5A] text-white text-[10px] font-mono uppercase tracking-[0.25em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // LUBALIN-1968
        </a>
      )}

      {/* Lubalin geometric ligatures */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border-4 border-[#E01E5A] bg-[#17171D] p-8 sm:p-14 space-y-6 shadow-[12px_12px_0px_#FFFFFF] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#E01E5A] uppercase tracking-[0.3em] font-black border-b border-[#E01E5A]/40 pb-3">
            <span>HERB LUBALIN &amp; TOM CARNASE // AVANT GARDE MAGAZINE</span>
            <span>ISSUE 1 · JANUARY 1968</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-white leading-none">
            AVANT<br /><span className="text-[#E01E5A]">GARDE</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-medium">
            Interlocking geometric ligatures, extreme negative kerning where letters touch and fuse, unflinching cultural critique, and the typographic revolution of the late 1960s.
          </p>
        </header>

        {/* Famous Avant Garde Magazine Spreads */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              issue: "ISSUE NO. 08 // 1969",
              title: "The Marilyn Monroe Portfolio",
              desc: "Bert Stern's last sitting photos paired with monumental bold Lubalin type setting every headline as an interlocking geometric puzzle.",
            },
            {
              issue: "THE LOGOTYPE BIRTH",
              title: "ITC Avant Garde Gothic",
              desc: "Designed originally for the magazine masthead, featuring radical angled alternate ligatures for AV, WA, LA, and Th.",
            },
            {
              issue: "ISSUE NO. 13 // 1971",
              title: "The Anti-War Broadsheet",
              desc: "Ralph Ginzburg's fearless editorial design confronting political hypocrisy through raw black-and-white photojournalism.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#17171D] border-2 border-white/20 space-y-2 hover:border-[#E01E5A] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#E01E5A] font-black uppercase block">
                {item.issue}
              </span>
              <h3 className="text-base font-black uppercase text-white">{item.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-normal">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/20 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-black">
          <span>RALPH GINZBURG &amp; HERB LUBALIN COLLABORATION</span>
          <span>TYPOGRAPHY AS VISUAL COMMUNICATION BEYOND WORDS</span>
        </footer>
      </div>
    </div>
  );
};
