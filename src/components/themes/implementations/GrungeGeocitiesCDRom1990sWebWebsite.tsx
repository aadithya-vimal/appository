"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Globe, Disc, Flame, Terminal, FileCode, Sparkles, AlertTriangle, Monitor } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const GrungeGeocitiesCDRom1990sWebWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [visitorCount, setVisitorCount] = useState(133742);
  const [activeTab, setActiveTab] = useState<'guestbook' | 'webring' | 'cdrom'>('guestbook');

  return (
    <div className={`relative min-h-screen bg-[#000080] text-[#FFFF00] font-mono selection:bg-[#00FF00] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="1990s" isStandalone={isStandalone} />
      <div id="hero">
      {/* 90s Marquee simulation */}
      <div className="bg-[#C0C0C0] text-black border-b-2 border-white px-4 py-1 text-xs font-bold flex justify-between items-center shadow-inner">
        <span className="flex items-center gap-2">
          <Monitor className="w-4 h-4 text-blue-800" /> Best Viewed in Netscape Navigator 3.0 at 800x600 Resolution &bull; 256 Colors
        </span>
        <span className="text-red-700 animate-pulse">*** UNDER CONSTRUCTION ***</span>
      </div>

      <header className="max-w-5xl mx-auto px-4 py-8 text-center space-y-4">
        {/* Animated 90s WordArt style title */}
        <div className="inline-block border-4 border-dashed border-[#FF00FF] p-4 bg-black/60 shadow-[8px_8px_0px_#00FF00]">
          <h1 className="text-3xl md:text-6xl font-black italic tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#00FF00] via-[#FFFF00] to-[#FF00FF]">
            ⚡ CYBER_REALM 98 ⚡
          </h1>
          <p className="text-xs md:text-sm text-[#00FFFF] mt-2 font-mono">
            Welcome to the digital frontier of dial-up modems, CD-ROM encyclopedias, and grunge zines!
          </p>
        </div>

        {/* Counter & Midi Player */}
        <div className="flex flex-wrap justify-center items-center gap-4 text-xs">
          <div className="bg-black border-2 border-[#808080] px-4 py-1.5 text-[#00FF00] font-mono tracking-widest">
            VISITOR COUNT: [{visitorCount}]
          </div>
          <button
            onClick={() => setVisitorCount(v => v + 1)}
            className="bg-[#C0C0C0] text-black border-2 border-t-white border-l-white border-b-black border-r-black px-3 py-1 font-bold active:border-t-black active:border-l-black"
          >
            ★ Click To Sign Web Guestbook
          </button>
        </div>

        {/* Navigation Bar in 90s Bevel Button Style */}
        <nav className="flex justify-center gap-2 pt-2 flex-wrap">
          {[
            { id: 'guestbook', label: '📖 Guestbook & Cool Links' },
            { id: 'webring', label: '🕸 The Cyberspace Webring' },
            { id: 'cdrom', label: '💿 Encarta 95 Interactive' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 text-xs md:text-sm font-black uppercase border-2 ${
                activeTab === tab.id
                  ? 'bg-[#FFFF00] text-black border-black shadow-[3px_3px_0px_#FF00FF]'
                  : 'bg-[#C0C0C0] text-black border-t-white border-l-white border-b-black border-r-black hover:bg-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 pb-12">
        {activeTab === 'guestbook' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-black/80 border-4 border-double border-[#00FFFF] p-6 shadow-[6px_6px_0px_#FFFF00]">
              <h2 className="text-xl font-black text-[#00FF00] uppercase mb-3 flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" /> Hot Web Links &amp; Bookmarks
              </h2>
              <ul className="space-y-3 text-xs md:text-sm text-[#00FFFF]">
                <li className="border-b border-[#00FFFF]/30 pb-2">
                  <a href="#" className="underline text-[#FFFF00] hover:text-[#FF00FF]">Altavista Search Engine</a> &mdash; Find 100,000s of FTP sites and IRC rooms.
                </li>
                <li className="border-b border-[#00FFFF]/30 pb-2">
                  <a href="#" className="underline text-[#FFFF00] hover:text-[#FF00FF]">Winamp Media Player</a> &mdash; &ldquo;It really whips the llama&apos;s tail!&rdquo; 128kbps MP3s.
                </li>
                <li className="border-b border-[#00FFFF]/30 pb-2">
                  <a href="#" className="underline text-[#FFFF00] hover:text-[#FF00FF]">Geocities SiliconValley/Heights/4096</a> &mdash; Hosted personal homepage.
                </li>
              </ul>
            </div>

            <div className="bg-[#C0C0C0] text-black border-4 border-t-white border-l-white border-b-black border-r-black p-4 text-xs font-sans">
              <div className="font-bold uppercase mb-2 border-b border-black pb-1 flex items-center gap-1">
                <AlertTriangle className="w-4 h-4 text-yellow-600" /> Dial-Up Status
              </div>
              <p className="mb-2">Modem: USRobotics 56k V.90</p>
              <p className="mb-2">Connect speed: 48,000 bps</p>
              <p className="text-[10px] text-gray-700 italic">Connected to AOL Gateway via COM3</p>
            </div>
          </div>
        )}

        {activeTab === 'webring' && (
          <div className="bg-black border-4 border-[#FF00FF] p-6 text-center space-y-4">
            <h3 className="text-2xl font-black text-[#FFFF00] uppercase">The Cyber Grunge Webring</h3>
            <p className="text-xs text-[#00FFFF] max-w-xl mx-auto">
              This site is site #42 in the Underground Zine &amp; Industrial Music Webring.
            </p>
            <div className="flex justify-center gap-4 text-xs font-bold">
              <button className="bg-[#C0C0C0] text-black px-4 py-1.5 border-2 border-t-white border-l-white border-b-black border-r-black">
                [ &lt;&lt; Prev Site ]
              </button>
              <button className="bg-[#C0C0C0] text-black px-4 py-1.5 border-2 border-t-white border-l-white border-b-black border-r-black">
                [ Random Site ]
              </button>
              <button className="bg-[#C0C0C0] text-black px-4 py-1.5 border-2 border-t-white border-l-white border-b-black border-r-black">
                [ Next Site &gt;&gt; ]
              </button>
            </div>
          </div>
        )}

        {activeTab === 'cdrom' && (
          <div className="bg-[#000040] border-4 border-[#00FF00] p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#FFFF00]">
              <Disc className="w-6 h-6 animate-spin" style={{ animationDuration: '3s' }} />
              <h3 className="text-xl font-bold uppercase font-serif">Encarta Multimedia CD-ROM 1995</h3>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              650 Megabytes of high-density optical storage containing 26,000 articles, 8,000 color photos, 
              and 9 hours of digitized 8-bit mono WAV audio clips!
            </p>
          </div>
        )}
      </main>

      {/* 90s Footer */}
      </div>
      <ThemeEcosystemSuite slug="1990s" footerNote={"© 1998 CyberRealm Studios · Created with Microsoft FrontPage 98"} />
    </div>
  );
};

export default GrungeGeocitiesCDRom1990sWebWebsite;
