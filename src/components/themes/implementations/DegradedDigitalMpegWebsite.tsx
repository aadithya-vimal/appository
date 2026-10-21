"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Play, Sparkles, Compass, Video, Wifi } from "lucide-react";

export const DegradedDigitalMpegWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080B12] text-[#E2E8F0] font-mono selection:bg-[#0284C7] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#0284C7] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // REALPLAYER-1998
        </a>
      )}

      {/* Degraded digital video streaming container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#0284C7] bg-[#101726] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs text-[#0284C7] uppercase tracking-[0.3em] font-black border-b border-blue-950 pb-3">
            <span>REALMEDIA REALVIDEO G2 // 28.8 KBPS DIAL-UP MODEM STREAM</span>
            <span className="text-[#F97316] flex items-center gap-1">
              <Wifi className="w-4 h-4 animate-pulse" />
              BUFFERING (48%)...
            </span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            144p Stream &amp;<br /><span className="text-[#0284C7]">MPEG-1 Degradation</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Tiny 160x120 pixel video frames stuttering at 12 frames per second over screeching 56k dial-up modems, heavily compressed audio bit-crushed to 11 kHz, and pixelated early web streaming.
          </p>
        </header>

        {/* 1990s Streaming Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "160 × 120", label: "QCIF Resolution", sub: "Quarter Common Format" },
            { metric: "12.0 FPS", label: "Frame Stutter", sub: "Frame Drop on Packet Loss" },
            { metric: "28.8 KBPS", label: "V.34 Dial-Up Modem", sub: "Bandwidth Bottleneck" },
            { metric: "REALAUDIO 5.0", label: "Audio Compression", sub: "8-Bit 11.025 kHz Mono" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#121A2C] border border-blue-950 space-y-1">
              <span className="text-[10px] text-[#0284C7] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Early Web Video Artifacts */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              feature: "PACKET LOSS MACROBLOCKS",
              desc: "Lost UDP packets causing giant frozen rectangular blocks of pixels to linger on screen for ten seconds until the next keyframe arrives.",
            },
            {
              feature: "BIT-CRUSHED AUDIO GURGLES",
              desc: "Extreme audio quantization making human voices sound like they are speaking through underwater metallic tubes.",
            },
            {
              feature: "POSTAGE STAMP CINEMA",
              desc: "Watching movie trailers in postage-stamp-sized 2-inch windows surrounded by brushed metallic RealPlayer skins.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#121A2C] border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.feature}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>PROGRESSIVE NETWORKS / REALNETWORKS SEATTLE ARCHIVE 1998</span>
          <span>THE FIRST GENERATION OF INTERNET BROADCASTING</span>
        </footer>
      </div>
    </div>
  );
};
