"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Tv, 
  Cpu, 
  Layers, 
  Sliders, 
  Sparkles, 
  Activity, 
  RotateCw, 
  Compass, 
  Shuffle,
  Eye
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PostDigitalProps {
  isStandalone?: boolean;
}

export const PostDigitalGlitchAnalogFusionWebsite: React.FC<PostDigitalProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [analogDegradation, setAnalogDegradation] = useState<number>(45);
  const [digitalArtifacts, setDigitalArtifacts] = useState<number>(60);
  const [activeMedia, setActiveMedia] = useState<"vhs-risograph" | "crackle-mp3" | "polaroid-ccd">("vhs-risograph");

  return (
    <div className={`relative min-h-screen bg-[#121216] text-[#e0e0e8] font-mono selection:bg-amber-400 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="post-digital" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className="border-b border-neutral-800 bg-[#18181f]/90 backdrop-blur px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-amber-400 via-rose-500 to-indigo-600 flex items-center justify-center text-black font-black">
              <Tv className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">
                POST-DIGITAL // ANALOG-DIGITAL HYBRIDITY
              </h1>
              <p className="text-[11px] text-neutral-400">
                FLORIAN CRAMER MANIFESTO &bull; PHYSICAL IMPERFECTION &bull; TANGIBLE GLITCH
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded bg-[#22222d] border border-neutral-700 text-amber-300 font-bold uppercase">
              HYBRID ARTIFACTS: ACTIVE
            </span>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#181822] border border-neutral-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center text-xs border-b border-neutral-800 pb-2">
              <span className="text-amber-400 font-bold uppercase">MEDIA: {activeMedia.replace("-", " + ")}</span>
              <span className="text-neutral-400">ENTROPY FACTOR: {analogDegradation + digitalArtifacts}%</span>
            </div>

            <div className="aspect-[16/10] w-full bg-[#0a0a0e] border border-neutral-800 rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
              {/* Scanlines & Halftone simulated noise */}
              <div 
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, rgba(245, 158, 11, 0.4) 1px, transparent 0)`,
                  backgroundSize: "6px 6px"
                }}
              />

              <div className="relative z-10 space-y-3">
                <span className="text-[10px] text-amber-400 uppercase font-bold tracking-widest bg-black/60 px-2 py-0.5 rounded border border-amber-500/30">
                  POST-DIGITAL PHILOSOPHY
                </span>
                <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight">
                  THE DIGITAL IS NO LONGER NOVEL. IT IS THE OXYGEN WE POLLUTE.
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans max-w-xl">
                  Post-digital design refuses pristine vector geometry. We re-introduce cassette tape hiss into FLAC masters, print digital PDFs onto vintage risograph drums, and embrace the authentic degradation of time.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-neutral-800 flex justify-between text-xs text-neutral-400">
                <span>WARMTH: 3000K</span>
                <span className="text-amber-400 font-bold">ANALOG CASSETTE TAPE RUNNING</span>
              </div>
            </div>

            <div className="flex gap-2">
              {(["vhs-risograph", "crackle-mp3", "polaroid-ccd"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setActiveMedia(m)}
                  className={`px-3 py-1.5 rounded text-xs font-bold uppercase transition-all ${
                    activeMedia === m
                      ? "bg-amber-400 text-black shadow-md"
                      : "bg-[#22222e] text-neutral-400 border border-neutral-800 hover:text-white"
                  }`}
                >
                  {m.replace("-", " + ")}
                </button>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#181822] border border-neutral-800 rounded-2xl p-5 space-y-4 text-xs">
            <h3 className="font-bold uppercase text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              Hybrid Noise Modulation
            </h3>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Tape Flutter &amp; Wow:</span>
                <span className="text-amber-400 font-bold">{analogDegradation}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                value={analogDegradation}
                onChange={(e) => setAnalogDegradation(parseInt(e.target.value))}
                className="w-full accent-amber-400 bg-[#252533]"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Quantization Loss (Bitcrush):</span>
                <span className="text-rose-400 font-bold">{digitalArtifacts}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                value={digitalArtifacts}
                onChange={(e) => setDigitalArtifacts(parseInt(e.target.value))}
                className="w-full accent-rose-500 bg-[#252533]"
              />
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="post-digital" />
    </div>
  );
};

export default PostDigitalGlitchAnalogFusionWebsite;
