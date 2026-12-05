"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, Zap, Eye, Sparkles, Radio, Shield, Terminal, Globe } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const CyberY2KMetallicFuturismWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [cdDriveLoaded, setCdDriveLoaded] = useState(true);
  const [cyberFilter, setCyberFilter] = useState<'chrome' | 'matrix' | 'acid'>('chrome');

  return (
    <div className={`relative min-h-screen bg-[#070B19] text-[#E0E7FF] font-mono selection:bg-[#FF007F] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="post-y2k" isStandalone={isStandalone} />
      <div id="hero">
      {/* Cyber Y2K Chrome Header */}
      <header className="relative bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E1B4B] border-b-2 border-[#38BDF8] p-8 md:p-12 overflow-hidden shadow-[0_4px_30px_rgba(56,189,248,0.3)]">
        {/* Holographic lens flare shimmer */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#FF007F]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#38BDF8]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#38BDF8]/20 border border-[#38BDF8] rounded-full text-xs font-black text-[#38BDF8] tracking-widest uppercase mb-3 shadow-[0_0_10px_#38BDF8]">
              <Zap className="w-3.5 h-3.5 fill-current" /> CYBER_Y2K &bull; 2000-2004 &bull; METALLIC FUTURE
            </div>
            <h1 className="text-4xl md:text-7xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#38BDF8] to-[#FF007F] drop-shadow-[0_0_15px_rgba(56,189,248,0.8)]">
              NEO_CHROME 2002
            </h1>
            <p className="text-xs md:text-sm text-slate-300 mt-1 max-w-xl">
              Silver puffer jackets, Oakley wrap-around sunglasses, rave glowsticks, translucent iMac G3s, and MP3 minidiscs.
            </p>
          </div>

          <div className="bg-[#0B1120] border-2 border-[#38BDF8] p-5 rounded-3xl shadow-[0_0_20px_rgba(56,189,248,0.4)] text-center">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#FF007F] block mb-2">Hologram Visual Shader</span>
            <div className="flex gap-2">
              <button
                onClick={() => setCyberFilter('chrome')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${cyberFilter === 'chrome' ? 'bg-[#38BDF8] text-black border-white shadow-[0_0_10px_#38BDF8]' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
              >
                Chrome
              </button>
              <button
                onClick={() => setCyberFilter('matrix')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${cyberFilter === 'matrix' ? 'bg-[#22C55E] text-black border-white shadow-[0_0_10px_#22C55E]' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
              >
                Matrix
              </button>
              <button
                onClick={() => setCyberFilter('acid')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${cyberFilter === 'acid' ? 'bg-[#FF007F] text-white border-white shadow-[0_0_10px_#FF007F]' : 'bg-slate-800 text-slate-300 border-slate-700'}`}
              >
                Acid Pink
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Experience */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0F172A]/80 border-2 border-[#38BDF8]/60 rounded-3xl p-6 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#38BDF8] to-[#818CF8] flex items-center justify-center text-black mb-4 shadow-[0_0_12px_#38BDF8]">
              <Disc className="w-6 h-6 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            <h3 className="text-xl font-black uppercase text-white mb-2">Sony NetMD Minidisc</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              ATRAC3 compression codec holding 320 minutes of Eurodance, trance anthems, and nu-metal on a single 1GB Hi-MD optical cartridge.
            </p>
          </div>

          <div className="bg-[#0F172A]/80 border-2 border-[#FF007F]/60 rounded-3xl p-6 shadow-[0_0_20px_rgba(255,0,127,0.2)]">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF007F] to-[#F43F5E] flex items-center justify-center text-white mb-4 shadow-[0_0_12px_#FF007F]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase text-white mb-2">Translucent Bondi Blue</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Transparent polycarbonate injection plastics revealing circuit boards, copper shielding traces, and internal cooling fans.
            </p>
          </div>

          <div className="bg-[#0F172A]/80 border-2 border-[#A855F7]/60 rounded-3xl p-6 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#A855F7] to-[#C084FC] flex items-center justify-center text-white mb-4 shadow-[0_0_12px_#A855F7]">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black uppercase text-white mb-2">WAP Wireless Mobile Web</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Nokia 3310 Snake II, monochrome LCD backlights, polyphonic ringtone composers, and 9.6 kbps CSD wireless packets.
            </p>
          </div>
        </section>

        {/* Millennium Bug Passed Banner */}
        <section className="bg-gradient-to-r from-[#030712] via-[#0F172A] to-[#030712] border-2 border-[#38BDF8] rounded-3xl p-8 text-center shadow-[0_0_30px_rgba(56,189,248,0.3)]">
          <span className="text-xs font-mono uppercase tracking-widest text-[#22C55E]">Y2K COMPLIANCE PASS: ALL SYSTEMS NOMINAL</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mt-2">
            01-01-2000 &bull; 00:00:01 GMT
          </h2>
          <p className="text-xs text-slate-400 mt-2 max-w-xl mx-auto">
            Mainframe clocks survived without rollover failure. Welcome to the 21st Century Cyber Era.
          </p>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="post-y2k" footerNote={"© 2001 CyberY2K Millennium Matrix · All Rights Reserved Optimized for Macromedia Shockwave Flash 5.0"} />
    </div>
  );
};

export default CyberY2KMetallicFuturismWebsite;
