"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Headphones, Sparkles, Move3d } from "lucide-react";

export const ImmersiveWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#07050E] text-[#F3E8FF] font-sans selection:bg-[#8B5CF6] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all shadow-lg"
        >
          ← APPOSITORY // IMMERSIVE-SPATIAL
        </a>
      )}

      {/* Floating ambient spatial gradient blobs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-white/10 rounded-3xl bg-white/[0.04] p-8 sm:p-12 space-y-6 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-white/10 pb-4">
            <span className="text-xs font-mono text-purple-300 font-bold uppercase tracking-[0.3em] flex items-center gap-2">
              <Move3d className="w-4 h-4 text-purple-400" /> SPATIAL REALITY RUNTIME // FOVEATED DISPLAY
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-mono font-bold">
              MOTION-TO-PHOTON: 7.2 MS
            </span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-extralight tracking-tight text-white leading-none">
            Spatial Immersion
          </h1>

          <p className="text-xs sm:text-sm text-purple-200/70 max-w-xl leading-relaxed font-light">
            Gaze-directed foveated micro-OLED rendering, raytraced head-related transfer function (HRTF) spatial acoustics, and high-frequency vibrotactile haptic surfaces.
          </p>
        </header>

        {/* Sensory channels */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Dual 4K Micro-OLED",
              spec: "64 PPD Sharpness",
              desc: "Retinal resolution displays eliminating screen door effect with wide 95% DCI-P3 color reproduction.",
            },
            {
              title: "Raytraced Spatial Audio",
              spec: "Acoustic Reflection Mesh",
              desc: "Real-time acoustic simulation modeling room geometry, wall material absorption, and binaural audio occlusions.",
            },
            {
              title: "Eye & Gesture Tracking",
              spec: "Direct Neural Gaze",
              desc: "Sub-millimeter optical hand pose recognition and high-speed infrared eye tracking for intuitive navigation.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2 hover:border-white/20 transition-colors backdrop-blur-md"
            >
              <span className="text-[10px] font-mono text-purple-300 font-bold uppercase block">
                {item.spec}
              </span>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-purple-200/60 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-xs font-mono text-purple-300/50 uppercase tracking-widest">
          <span>SPATIAL AUDIO: DOLBY ATMOS BINAURAL</span>
          <span>FIELD OF VIEW: 110° DIAGONAL STEREO</span>
        </footer>
      </div>
    </div>
  );
};
