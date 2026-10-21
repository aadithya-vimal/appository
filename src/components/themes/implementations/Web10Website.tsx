"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, HardHat, Music, MessageSquare, Flame } from "lucide-react";

export const Web10Website: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [visitorCount, setVisitorCount] = useState<number>(4821);
  const [guestbookSigned, setGuestbookSigned] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestComment, setGuestComment] = useState("");

  const handleSignGuestbook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName) return;
    setGuestbookSigned(true);
    setVisitorCount((c) => c + 1);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#000033] text-[#FFFF00] font-sans selection:bg-[#FF00FF] selection:text-white overflow-x-hidden text-center p-4 sm:p-8">
      {/* Tiled Starfield Dot Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#FFFFFF_10%,transparent_11%)] bg-[size:24px_24px] pointer-events-none opacity-80" />

      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3 py-1 bg-[#C0C0C0] text-black font-bold text-xs border-2 border-t-white border-l-white border-r-black border-b-black shadow-md hover:bg-white"
        >
          [ &lt;-- BACK TO APPOSITORY ]
        </a>
      )}

      {/* Main 90s Personal Homepage Table Frame */}
      <div className="max-w-4xl mx-auto bg-black/90 border-4 border-double border-[#00FFFF] p-4 sm:p-8 shadow-[0_0_30px_rgba(0,255,255,0.4)] relative z-10 space-y-6 text-left">
        {/* Animated Marquee Headline Simulation */}
        <div className="bg-[#000080] text-white p-2 border-2 border-white text-center font-bold text-xs sm:text-sm tracking-wider animate-pulse">
          ★ ★ ★ WELCOME TO CYBERSPACES 1996 · BEST VIEWED IN NETSCAPE NAVIGATOR AT 800x600 RESOLUTION ★ ★ ★
        </div>

        {/* Big Neon Rainbow Header */}
        <header className="text-center space-y-3 py-4 border-b-2 border-dashed border-[#FF00FF]">
          <div className="flex justify-center items-center gap-2">
            <HardHat className="w-6 h-6 text-[#FFFF00] animate-bounce" />
            <span className="text-xs font-bold text-[#FF0000] uppercase bg-[#FFFF00] px-2 py-0.5">
              UNDER CONSTRUCTION! PLEASE PARDON OUR DUST!
            </span>
            <HardHat className="w-6 h-6 text-[#FFFF00] animate-bounce" />
          </div>

          <h1 className="text-3xl sm:text-6xl font-black tracking-tight text-[#00FFFF] drop-shadow-[3px_3px_0px_#FF00FF]">
            NeoZone's CyberPad
          </h1>

          <p className="text-xs sm:text-sm font-bold text-[#00FF00] font-mono">
            ~*~ Cool links, MIDI music files, animated GIFs, and 3D rotating graphics ~*~
          </p>
        </header>

        {/* 90s Hit Counter Section */}
        <div className="flex flex-wrap items-center justify-center gap-4 py-2 border-b-2 border-dashed border-[#FF00FF]">
          <span className="text-xs font-bold text-white uppercase">YOU ARE OFFICIAL VISITOR NUMBER:</span>
          {/* Classic Odometer Hit Counter */}
          <div className="bg-black border-2 border-[#808080] px-3 py-1 flex items-center gap-1 font-mono text-lg font-black text-[#00FF00] tracking-widest shadow-inner">
            {String(visitorCount).padStart(6, "0")}
          </div>
        </div>

        {/* Body Content Columns */}
        <section className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-12"}`}>
          {/* Left Column (8 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-8"} space-y-4`}>
            <h2 className="text-xl font-bold text-[#FF00FF] uppercase border-b border-[#FF00FF] pb-1 flex items-center gap-2">
              <Flame className="w-5 h-5 text-red-500" />
              <span>ABOUT MY HOMEPAGE</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#00FF00] leading-relaxed font-mono">
              Hi! Welcome to my slice of the World Wide Web. I built this page using Windows 95 Notepad and Microsoft FrontPage. I am currently learning HTML 3.2 tags, frames, and Java applets.
            </p>

            {/* Favorite Links List */}
            <div className="p-3 bg-[#000040] border border-[#00FFFF] space-y-2 text-xs">
              <div className="font-bold text-[#FFFF00] uppercase">MY FAVORITE CYBERSPACE BOOKMARKS:</div>
              <ul className="list-disc pl-5 space-y-1 text-[#00FFFF] underline font-mono">
                <li><a href="#" className="hover:text-white">AltaVista Search Engine</a></li>
                <li><a href="#" className="hover:text-white">Yahoo! Web Directory Directory</a></li>
                <li><a href="#" className="hover:text-white">GeoCities BeverlyHills Neighborhood</a></li>
                <li><a href="#" className="hover:text-white">The Official Space Jam Movie Website (1996)</a></li>
              </ul>
            </div>
          </div>

          {/* Right Column: 88x31 Button Badges & Guestbook (4 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-4"} space-y-4`}>
            <div className="p-3 bg-[#000040] border border-[#FF00FF] space-y-2">
              <span className="text-[11px] font-bold text-[#FFFF00] uppercase block">WEB BADGES (88x31):</span>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold font-mono">
                <div className="bg-[#C0C0C0] text-black p-1 border-2 border-t-white border-l-white border-r-black border-b-black text-center">
                  NETSCAPE 3.0
                </div>
                <div className="bg-red-600 text-white p-1 border text-center">
                  NOTEPAD!
                </div>
                <div className="bg-blue-600 text-white p-1 border text-center">
                  800x600 REC
                </div>
                <div className="bg-emerald-600 text-white p-1 border text-center">
                  HTML 3.2
                </div>
              </div>
            </div>

            {/* Guestbook Signer */}
            <div className="p-3 bg-[#000040] border border-[#00FF00] space-y-2">
              <span className="text-xs font-bold text-[#00FF00] uppercase block flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                <span>SIGN MY GUESTBOOK</span>
              </span>

              {guestbookSigned ? (
                <div className="text-xs text-[#FFFF00] font-mono">
                  Thanks {guestName}! Your signature has been saved to guestbook.txt!
                </div>
              ) : (
                <form onSubmit={handleSignGuestbook} className="space-y-2 text-xs">
                  <input
                    type="text"
                    placeholder="Your Handle..."
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full p-1 bg-black border border-[#808080] text-white font-mono text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full py-1 bg-[#C0C0C0] text-black font-bold border-2 border-t-white border-l-white border-r-black border-b-black active:border-t-black active:border-l-black active:border-r-white active:border-b-white text-xs"
                  >
                    SIGN GUESTBOOK!
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Footer WebRing Banner */}
        <footer className="border-t-2 border-dashed border-[#00FFFF] pt-4 text-center space-y-2 text-xs font-mono text-neutral-400">
          <div className="inline-block p-2 bg-[#000040] border border-[#FFFF00] text-white">
            [ &lt;&lt; PREV SITE ] · [ CYBER-RING #412 ] · [ NEXT SITE &gt;&gt; ]
          </div>
          <div>Last Updated: August 29, 1996 · Best viewed with 28.8k Dial-up Modem</div>
        </footer>
      </div>
    </div>
  );
};
