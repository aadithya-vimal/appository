"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Flame, 
  Heart, 
  Globe, 
  Send, 
  Folder, 
  FileText, 
  Monitor,
  Terminal,
  Compass,
  Smile,
  Star
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface InternetCoreProps {
  isStandalone?: boolean;
}

export const InternetCoreNostalgiaCyberspaceWebsite: React.FC<InternetCoreProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [visitorCount, setVisitorCount] = useState(133742);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [guestbookName, setGuestbookName] = useState("");
  const [guestbookMessage, setGuestbookMessage] = useState("");
  const [guestbookEntries, setGuestbookEntries] = useState([
    { name: "xX_Cyber_Drifter_99_Xx", date: "04/12/2001", text: "ur site is so radical!! *~awesome~* added u to my webring!!" },
    { name: "NeoN_Angel_2000", date: "08/23/2003", text: "BEST VIEWED IN NETSCAPE NAVIGATOR 4.0 AT 800x600 RESOLUTION!!" },
    { name: "h4ck3r_m4st3r", date: "11/05/2004", text: "who is listening to trance tracks in winamp right now?? \m/" }
  ]);

  const [activeMidiTrack, setActiveMidiTrack] = useState("CYBER_DREAM_2000.MID");

  const handleSignGuestbook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestbookName.trim() || !guestbookMessage.trim()) return;
    setGuestbookEntries([
      { name: guestbookName, date: "09/04/2026", text: guestbookMessage },
      ...guestbookEntries
    ]);
    setGuestbookName("");
    setGuestbookMessage("");
    setVisitorCount(c => c + 1);
  };

  return (
    <div className={`relative min-h-screen bg-[#000033] text-[#00ffcc] font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`} style={{
      backgroundImage: `radial-gradient(#00ffff 1px, transparent 1px), radial-gradient(#ff00ff 1px, transparent 1px)`,
      backgroundSize: "40px 40px",
      backgroundPosition: "0 0, 20px 20px"
    }}>
      <ThemeNavbar slug="internet-core" isStandalone={isStandalone} />
      <div id="hero">
      {/* 90s Cyber Banner Header */}
      <header className="bg-gradient-to-r from-[#990099] via-[#000088] to-[#009999] border-b-4 border-yellow-300 p-4 text-center shadow-lg relative">
        <div className="flex items-center justify-between max-w-6xl mx-auto flex-wrap gap-2">
          <div className="flex items-center space-x-2">
            <span className="text-xl animate-bounce">💾</span>
            <span className="text-xs sm:text-sm font-black text-yellow-300 tracking-wider">
              ★ CYBERSPACE PORTAL 2000 ★
            </span>
          </div>

          {/* Visitor Counter */}
          <div className="bg-black border-2 border-[#ff00ff] px-3 py-1 flex items-center space-x-2 rounded">
            <span className="text-[10px] text-yellow-400 font-bold">VISITORS:</span>
            <span className="font-mono text-sm tracking-widest text-lime-400 font-black">
              {visitorCount.toString().padStart(8, "0")}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsAudioMuted(!isAudioMuted)}
              className="px-2 py-1 bg-yellow-400 hover:bg-yellow-300 text-black font-bold text-xs border border-white flex items-center space-x-1"
            >
              {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-red-600 animate-pulse" />}
              <span>MIDI AUDIO: {isAudioMuted ? "OFF" : "PLAYING"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Retro Marquee Ticker */}
      <div className="bg-yellow-300 text-black font-bold text-xs py-1 px-4 border-b-2 border-black overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-marquee uppercase tracking-wider">
          ★★★ WELCOME TO MY DIGITAL REALM ★ UNDER HEAVY CONSTRUCTION ★ SIGN THE GUESTBOOK ★ NO RIGHT CLICKING PLEASE ★ BEST VIEWED AT 1024x768 ★★★
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar: Webring, Badges, Navigation */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Win98 Style Window */}
          <div className="border-2 border-white bg-[#c0c0c0] text-black shadow-[4px_4px_0px_#000]">
            <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] px-2 py-1 flex items-center justify-between text-white font-bold text-xs">
              <span className="flex items-center space-x-1">
                <Monitor className="w-3.5 h-3.5" />
                <span>CYBER_EXPLORER.EXE</span>
              </span>
              <div className="flex space-x-1">
                <span className="w-3.5 h-3.5 bg-[#c0c0c0] text-black text-[10px] flex items-center justify-center border border-black cursor-pointer font-black">_</span>
                <span className="w-3.5 h-3.5 bg-[#c0c0c0] text-black text-[10px] flex items-center justify-center border border-black cursor-pointer font-black">□</span>
                <span className="w-3.5 h-3.5 bg-[#c0c0c0] text-black text-[10px] flex items-center justify-center border border-black cursor-pointer font-black">✕</span>
              </div>
            </div>

            <div className="p-4 space-y-3 text-xs">
              <div className="bg-white p-2 border border-black text-center font-bold text-purple-900">
                ~* MY CYBER SHRINE *~
              </div>
              <ul className="space-y-1.5 font-bold">
                {["🏠 Homepage Entrance", "🎨 8-Bit Pixel Art Shrine", "📻 Winamp MIDI Jukebox", "📚 Web Development Lore", "🪐 Geocities Neighborhoods"].map((item, idx) => (
                  <li key={idx} className="hover:bg-[#000080] hover:text-white p-1 cursor-pointer transition-colors border border-transparent hover:border-black">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Winamp Player Widget */}
          <div className="border-2 border-neutral-700 bg-neutral-900 text-lime-400 p-3 shadow-[4px_4px_0px_#00ffcc]">
            <div className="flex items-center justify-between border-b border-neutral-700 pb-1 mb-2">
              <span className="text-[11px] font-bold text-yellow-400">WINAMP v2.91 // JUKES</span>
              <span className="text-[10px] text-neutral-400">128kbps stereo</span>
            </div>
            <div className="bg-black p-2 border border-neutral-800 text-center text-xs font-mono tracking-wider text-lime-300">
              {activeMidiTrack}
            </div>
            <div className="flex justify-between items-center mt-3 pt-2 border-t border-neutral-800 text-[10px]">
              <button className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-600">PREV</button>
              <button className="px-3 py-1 bg-lime-400 text-black font-bold border border-black">PLAY</button>
              <button className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-600">NEXT</button>
            </div>
          </div>

          {/* 88x31 Animated Badges Matrix */}
          <div className="border-2 border-fuchsia-500 bg-black/80 p-3">
            <h4 className="text-xs font-bold text-yellow-300 text-center mb-2 uppercase">
              ★ OFFICIAL CYBER BADGES ★
            </h4>
            <div className={`grid gap-2 text-[10px] font-bold text-center ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="border border-cyan-400 bg-cyan-950 p-1 text-cyan-300">NETSCAPE NOW!</div>
              <div className="border border-rose-500 bg-rose-950 p-1 text-rose-300">MADE WITH NOTEPAD</div>
              <div className="border border-lime-400 bg-lime-950 p-1 text-lime-300">VALID HTML 4.01</div>
              <div className="border border-purple-500 bg-purple-950 p-1 text-purple-300">GEOCITIES CITIZEN</div>
            </div>
          </div>
        </aside>

        {/* Center Main Stage Content */}
        <main className="lg:col-span-8 space-y-6">
          {/* Main Welcome Hero */}
          <div className="border-2 border-[#00ffff] bg-black/80 p-6 shadow-[6px_6px_0px_#ff00ff]">
            <div className="text-center space-y-2 pb-4 border-b border-[#00ffff]/40">
              <h2 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-rose-500 to-cyan-300 animate-pulse">
                WELCOME TO MY CYBERSPACE!
              </h2>
              <p className="text-xs sm:text-sm text-[#00ffcc]">
                A preserved temple of early web aesthetics, raw table layouts, and sovereign personal hompages.
              </p>
            </div>

            <div className="my-6 space-y-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
              <p>
                In an era before algorithmic walled gardens and homogenized minimalist templates, the World Wide Web was a decentralized frontier of customized HTML, handcrafted MIDI background tracks, and personal sovereignty.
              </p>
              <div className="p-3 bg-purple-950/60 border border-purple-500 text-purple-200">
                ⚡ <strong>CURRENT STATUS:</strong> Building an archive of early internet net-art, BBS message board artifacts, and classic Flash animations!
              </div>
            </div>
          </div>

          {/* Guestbook Component */}
          <div className="border-2 border-yellow-400 bg-black/90 p-5 shadow-[4px_4px_0px_#00ffff]">
            <div className="flex items-center space-x-2 border-b border-yellow-400/40 pb-3 mb-4">
              <Star className="w-4 h-4 text-yellow-400 animate-spin" />
              <h3 className="text-sm font-bold text-yellow-300 uppercase">
                DIGITAL GUESTBOOK (SIGN BELOW!)
              </h3>
            </div>

            {/* Signature Form */}
            <form onSubmit={handleSignGuestbook} className="space-y-3 mb-6 bg-neutral-900/60 p-4 border border-neutral-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Your Cyber Handle / Alias"
                  value={guestbookName}
                  onChange={(e) => setGuestbookName(e.target.value)}
                  className="bg-black border border-cyan-400 text-cyan-300 p-2 text-xs focus:outline-none focus:border-yellow-300"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-black font-black text-xs p-2 uppercase flex items-center justify-center space-x-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>POST TO GUESTBOOK</span>
                </button>
              </div>
              <textarea
                placeholder="Leave your mark on this web sanctuary..."
                value={guestbookMessage}
                onChange={(e) => setGuestbookMessage(e.target.value)}
                rows={2}
                className="w-full bg-black border border-cyan-400 text-cyan-300 p-2 text-xs focus:outline-none focus:border-yellow-300"
              />
            </form>

            {/* Guestbook Log Feed */}
            <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
              {guestbookEntries.map((entry, idx) => (
                <div key={idx} className="p-3 border border-neutral-800 bg-neutral-950/80 text-xs space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-yellow-300">{entry.name}</span>
                    <span className="text-neutral-500">{entry.date}</span>
                  </div>
                  <p className="text-[#00ffcc] font-sans">{entry.text}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Webring Footer */}
      </div>
      <ThemeEcosystemSuite slug="internet-core" footerNote={"[ PREVIOUS SITE ] ★ THE CYBER-NET WEBRING ★ [ NEXT SITE ] HOMEPAGE HOSTED ON FREE CYBERSPACE SERVERS • ALL RIGHTS RESERVED 2000-2026"} />
    </div>
  );
};
