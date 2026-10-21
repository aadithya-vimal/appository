"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Video, Sparkles, Compass, Zap, Film } from "lucide-react";

export const AvcDatamoshIFrameWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#050710] text-[#EDE9FE] font-mono selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF007F] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#00F0FF] hover:text-black transition-all shadow-[0_0_20px_#FF007F]"
        >
          ← APPOSITORY // I-FRAME-DATAMOSH
        </a>
      )}

      {/* Datamoshing compression macroblock container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#FF007F] bg-[#0C1024] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(255,0,127,0.35)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-pink-950 pb-3">
            <span className="text-[#00F0FF]">H.264 / AVC CODEC CORRUPTION // I-FRAME REMOVED VIA HEX EDIT</span>
            <span className="text-[#FACC15]">P-FRAME VECTOR PROPAGATION: 100%</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] via-white to-[#00F0FF] drop-shadow-[0_0_30px_rgba(255,0,127,0.6)] leading-none">
            I-Frame Drop &amp;<br />Pixel Melting
          </h1>

          <p className="text-xs sm:text-sm text-pink-200/80 max-w-xl leading-relaxed font-sans font-light">
            Excising intra-coded keyframes from compressed video streams, forcing subsequent motion vectors to drag and smear pixel macroblocks from the previous scene into surreal melting digital fluid cascades.
          </p>
        </header>

        {/* Video Codec Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "DEL(I-FRAME)", label: "Keyframe Stripped", sub: "Forced Continuous P-Frame" },
            { metric: "16 × 16", label: "Macroblock Grid", sub: "Discrete Cosine Transform" },
            { metric: "MV SMAPPING", label: "Motion Vector Smear", sub: "Inter-Frame Optical Flow" },
            { metric: "CABAC", label: "Entropy Encoding", sub: "Context-Adaptive Binary" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#101630] border-2 border-pink-950 space-y-1">
              <span className="text-[10px] text-[#00F0FF] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-pink-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Datamoshing Techniques */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              technique: "P-FRAME DUPLICATION",
              desc: "Repeating a single motion vector frame dozens of times, causing textures to endlessly melt, stretch, and flow like digital liquid paint.",
            },
            {
              technique: "BLOOM SHOT TRANSITION",
              desc: "Walking into a solid blue wall and cutting out the I-frame, so the actor's silhouette is instantaneously filled with the next video scene.",
            },
            {
              technique: "MACROBLOCK QUANTIZATION ERROR",
              desc: "Corrupted transform coefficients generating giant 16x16 pixel blocks of solid neon magenta and cyan distortion.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#101630] border border-pink-900/40 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.technique}</h3>
              <p className="text-xs text-pink-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-pink-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-pink-400/50 uppercase tracking-widest font-bold">
          <span>AVIDEMUX &amp; FFMPEG CODEC MANIPULATION ART ARCHIVE</span>
          <span>THE BEAUTY OF COMPRESSION CODECS BREAKING DOWN</span>
        </footer>
      </div>
    </div>
  );
};
