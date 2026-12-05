"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Globe, Heart, Star, Sparkles } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const OldInternetWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#000033] text-[#FFFFCC] font-serif selection:bg-[#FFFF00] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="old-internet" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      {/* Geocities style starry web page */}
      <div className="max-w-3xl mx-auto space-y-6 bg-[#000066] border-4 border-double border-[#FFFF00] p-6 sm:p-10 shadow-2xl">
        {/* Marquee Header */}
        <div className="bg-[#FFFF00] text-black p-2 text-center font-bold font-sans text-xs uppercase tracking-widest animate-pulse">
          *** WELCOME TO MY HOMEPAGE! PLEASE SIGN MY GUESTBOOK! ***
        </div>

        <header className="text-center space-y-3">
          <h1 className="text-4xl sm:text-6xl font-black text-[#FFCC00] drop-shadow-[2px_2px_0px_#FF0000]">
            ~*~ CyberRealm 1997 ~*~
          </h1>
          <p className="text-xs text-[#00FFFF] font-sans">
            Hosted in GeoCities / SiliconValley / Heights / 4092
          </p>
        </header>

        {/* Construction Bar */}
        <div className="border-2 border-dashed border-[#FF0000] p-3 text-center bg-black/40 text-xs font-sans text-[#FF6600] font-bold">
          🚧 SITE CONSTANTLY UNDER CONSTRUCTION! 🚧
        </div>

        <div className="space-y-4 text-sm font-sans leading-relaxed text-[#FFFFFF]">
          <p>
            Hello fellow surfer! Welcome to my personal node on the World Wide Web! Here you will find my favorite MIDI music files, links to cool web rings, and Netscape Navigator tips!
          </p>

          <div className="border-t border-b border-[#FFFF00] py-3 text-xs">
            <span className="font-bold text-[#FFCC00]">COOL LINKS:</span>
            <ul className="list-disc pl-6 pt-2 space-y-1 text-[#00FFFF]">
              <li><a href="#" className="underline text-[#00FFFF] hover:text-[#FFFF00]">Yahoo! Search Engine Directory</a></li>
              <li><a href="#" className="underline text-[#00FFFF] hover:text-[#FFFF00]">Altavista: The Simple Search</a></li>
              <li><a href="#" className="underline text-[#00FFFF] hover:text-[#FFFF00]">Download Netscape Communicator 4.0</a></li>
            </ul>
          </div>
        </div>

        {/* Visitor Hit Counter */}
        <div className="p-4 bg-black border-2 border-neutral-600 rounded text-center space-y-1 font-mono">
          <div className="text-[10px] text-neutral-400">YOU ARE VISITOR NUMBER:</div>
          <div className="inline-block bg-[#111] px-4 py-1 border border-green-500 text-green-400 font-bold text-lg tracking-[0.3em]">
            004819
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="old-internet" footerNote={"Best viewed with Netscape Navigator 3.0 at 800×600 resolution. Member of the Sci-Fi CyberWebRing [Prev] · [Next] · [Random Site]"} />
    </div>
  );
};
