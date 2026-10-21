"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface Y2K2WebsiteProps {
  isStandalone?: boolean;
}

const modules = [
  {
    id: "disc",
    title: "HOLOGRAPHIC DISC.EXE",
    accent: "border-[#00F0FF]/60",
    titleBar: "from-[#00F0FF] to-[#7DF9FF]",
    heading: "Holographic Disc",
    headingColor: "text-[#00F0FF]",
    body: "Rainbow diffraction grating reflections shimmering across polycarbonate CD-ROMs.",
    bodyClass: "text-indigo-100",
    x: "sm:left-0 sm:top-0",
    rotate: "sm:-rotate-1",
  },
  {
    id: "shell",
    title: "TRANSLUCENT_SHELLS.EXE",
    accent: "border-[#FF00AA]/60",
    titleBar: "from-[#FF00AA] to-[#FF66CC]",
    heading: "Translucent Shells",
    headingColor: "text-[#FF00AA]",
    body: "Injection-molded frosted colored plastics revealing motherboard circuit traces.",
    bodyClass: "text-pink-100",
    x: "sm:left-40 sm:top-24",
    rotate: "sm:rotate-1",
  },
  {
    id: "blob",
    title: "BLOBJECT_DESIGN.EXE",
    accent: "border-[#FFE600]/60",
    titleBar: "from-[#FFE600] to-[#FFF68F]",
    heading: "Blobject Design",
    headingColor: "text-[#FFE600]",
    body: "Organic bulbous curvilinear geometry rejecting rigid industrial rectangularity.",
    bodyClass: "text-yellow-100",
    x: "sm:left-16 sm:top-52",
    rotate: "sm:-rotate-2",
  },
];

export const Y2K2Website: React.FC<Y2K2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [focused, setFocused] = useState("disc");

  return (
    <div className="relative min-h-screen w-full bg-[#0A0C16] text-[#E0E7FF] font-sans selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#FF00AA] text-black text-xs font-black uppercase tracking-wider hover:opacity-90 transition-all shadow-[0_0_15px_#00F0FF]"
        >
          ← APPOSITORY // CYBER-2000
        </a>
      )}

      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,240,255,0.1)_0%,rgba(255,0,170,0.1)_50%,rgba(255,230,0,0.1)_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-10 py-20 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-[#00F0FF] border-b border-[#00F0FF]/30 pb-3">
          <span>Y2K DESKTOP // WINDOW MANAGER 2.0</span>
          <span className="text-[#FF00AA]">MILLENNIUM BUG SURVIVOR · CD-ROM &amp; METALLIC PUFF</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-64 shrink-0">
            <div className="p-6 rounded-[32px] bg-gradient-to-b from-white/20 via-white/5 to-transparent border-2 border-[#00F0FF] shadow-[0_0_50px_rgba(0,240,255,0.3)] backdrop-blur-xl space-y-3">
              <span className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-[#00F0FF] block drop-shadow-[0_0_8px_#00F0FF]">
                MY COMPUTER
              </span>
              <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight bg-gradient-to-r from-[#00F0FF] via-white to-[#FF00AA] bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(0,240,255,0.5)] leading-none">
                CYBER Y2K
              </h1>
              <p className="text-[11px] font-mono text-indigo-200 leading-relaxed">
                Translucent Bondi Blue iMac enclosures, Oakley aerodynamic wraparound sunglasses, metallic puffer jackets, and futuristic rave techno loops.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {modules.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setFocused(m.id)}
                    className={`px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider border transition-all ${
                      focused === m.id
                        ? "bg-gradient-to-r from-[#00F0FF] to-[#FF00AA] text-black border-white"
                        : "bg-white/10 text-indigo-100 border-white/20 hover:bg-white/20"
                    }`}
                  >
                    {m.heading.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={`relative flex-1 ${isMobileView ? "space-y-5" : "min-h-[420px]"}`}>
            {modules.map((m) => (
              <div
                key={m.id}
                onMouseDown={() => setFocused(m.id)}
                className={`${isMobileView ? "" : `absolute ${m.x} ${m.rotate}`} ${m.accent} ${
                  focused === m.id ? "z-30 shadow-[0_0_40px_rgba(0,240,255,0.35)]" : "z-10"
                } w-full sm:max-w-sm rounded-2xl bg-[#12152A]/80 border-2 backdrop-blur-md overflow-hidden transition-shadow`}
              >
                <div className={`flex items-center justify-between px-3 py-2 bg-gradient-to-r ${m.titleBar} border-b border-black/30`}>
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider text-black">{m.title}</span>
                  <div className="flex gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/80 border border-black/30" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/50 border border-black/30" />
                    <span className="w-2.5 h-2.5 rounded-full bg-black/40 border border-black/30" />
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className={`font-black text-lg uppercase ${m.headingColor}`}>{m.heading}</h3>
                  <p className={`text-xs font-mono leading-relaxed ${m.bodyClass}`}>{m.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-[#00F0FF]/20 pt-4 flex flex-wrap justify-between text-[10px] font-mono text-indigo-300/60 uppercase tracking-widest font-bold">
          <span>DRAG. CLICK. BOOT. REBOOT. SURVIVE THE BUG.</span>
          <span>3 WINDOWS OPEN · SYSTEM STABLE</span>
        </footer>
      </div>
    </div>
  );
};
