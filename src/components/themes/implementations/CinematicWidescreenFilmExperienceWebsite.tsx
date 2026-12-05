"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Film, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Maximize, 
  Eye, 
  Compass, 
  Sparkles, 
  ChevronRight, 
  RotateCcw,
  Camera,
  Layers
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SceneCue {
  id: string;
  timecode: string;
  title: string;
  lens: string;
  focalLength: string;
  lighting: string;
  colorGrade: string;
  description: string;
}

interface CinematicProps {
  isStandalone?: boolean;
}

export const CinematicWidescreenFilmExperienceWebsite: React.FC<CinematicProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [aspectRatio, setAspectRatio] = useState<"2.39:1" | "1.85:1" | "1.43:1">("2.39:1");
  const [activeLut, setActiveLut] = useState<"teal-orange" | "technicolor" | "bleach-bypass" | "monochrome-35mm">("teal-orange");
  const [filmGrain, setFilmGrain] = useState<number>(35);
  const [selectedCueId, setSelectedCueId] = useState<string>("SCN-01");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const sceneCues: SceneCue[] = [
    {
      id: "SCN-01",
      timecode: "00:14:22:18",
      title: "SOLITARY HIGHWAY AT DAWN",
      lens: "ARRI Master Anamorphic 35mm T1.9",
      focalLength: "35mm @ f/2.0",
      lighting: "Golden Hour Sodium Silhouette",
      colorGrade: "Deep Amber Highlight // Cyan Shadow",
      description: "Atmospheric tracking shot gliding over wet desert asphalt following a vintage sports coupe toward the burning horizon."
    },
    {
      id: "SCN-02",
      timecode: "00:38:05:04",
      title: "THE NEON RAIN ENCOUNTER",
      lens: "Cooke Anamorphic /i Full Frame 50mm",
      focalLength: "50mm @ f/1.4",
      lighting: "Diffused Fluorescent Rim Light",
      colorGrade: "Hyper-saturated Magenta & Jade",
      description: "Close-up macro reflection in a puddles wet pavement as headlights sweep past towering glass monoliths."
    },
    {
      id: "SCN-03",
      timecode: "01:12:49:12",
      title: "OBSERVATORY CLIMAX ECLIPSE",
      lens: "Hawk V-Lite 80mm Anamorphic 2x",
      focalLength: "80mm @ f/2.8",
      lighting: "Solar Corona Backlit Flare",
      colorGrade: "Bleach Bypass High Contrast Silver",
      description: "Silhouetted figures under the rotating titanium dome as the ring of fire illuminates the interior telescope mechanism."
    }
  ];

  const currentCue = sceneCues.find((c) => c.id === selectedCueId) || sceneCues[0];

  return (
    <div className={`relative min-h-screen bg-[#050507] text-[#e3e3e8] font-sans selection:bg-amber-500 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="cinematic" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Production Slate Header */}
      <header className="border-b border-[#1c1c24] bg-[#09090f]/90 backdrop-blur px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-amber-500 to-rose-600 flex items-center justify-center text-black font-black font-mono shadow-[0_0_15px_rgba(245,158,11,0.4)]">
              <Film className="w-4 h-4 text-black" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black uppercase tracking-widest text-white font-mono">
                CINEMATOGRAPHY // 70MM ANAMORPHIC SUITE
              </h1>
              <p className="text-[11px] text-neutral-400 font-mono">
                DIRECTOR’S CUT FRAME COMPOSITION &bull; 24.000 FPS TIMECODE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs">
            <div className="flex items-center gap-1.5 bg-[#14141c] px-3 py-1.5 rounded border border-[#252533]">
              <span className="text-amber-400 font-bold">TC:</span>
              <span className="text-white font-mono">{currentCue.timecode}</span>
            </div>
            <div className="flex gap-1">
              {(["2.39:1", "1.85:1", "1.43:1"] as const).map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                    aspectRatio === ratio
                      ? "bg-amber-500 text-black shadow-md"
                      : "bg-[#14141c] text-neutral-400 border border-[#252533] hover:text-white"
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Main Screen Viewport */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Letterboxed Cinematic Player */}
        <div className="bg-[#020204] border-2 border-[#1c1c24] rounded-2xl p-4 sm:p-8 flex flex-col items-center justify-center relative shadow-2xl overflow-hidden">
          {/* Anamorphic Framing Container */}
          <div 
            className={`w-full relative transition-all duration-500 overflow-hidden rounded border border-neutral-800 bg-[#090a10] flex items-center justify-center ${
              aspectRatio === "2.39:1" 
                ? "aspect-[2.39/1] max-h-[520px]" 
                : aspectRatio === "1.85:1" 
                ? "aspect-[1.85/1] max-h-[560px]" 
                : "aspect-[1.43/1] max-h-[620px]"
            }`}
          >
            {/* Background simulated footage gradient */}
            <div className={`absolute inset-0 bg-gradient-to-tr transition-all duration-700 ${
              activeLut === "teal-orange"
                ? "from-[#0b1f2e] via-[#1a0f18] to-[#803810]"
                : activeLut === "technicolor"
                ? "from-[#220d18] via-[#0d2a1b] to-[#73400d]"
                : activeLut === "bleach-bypass"
                ? "from-[#14171a] via-[#24272c] to-[#40454c]"
                : "from-[#0a0a0a] via-[#222222] to-[#555555]"
            }`} />

            {/* Simulated Anamorphic Horizontal Blue Streak Flare */}
            <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 shadow-[0_0_20px_#38bdf8] pointer-events-none" />

            {/* Grain Noise Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-30" 
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.4) 1px, transparent 0)`,
                backgroundSize: `${Math.max(3, 10 - filmGrain * 0.1)}px ${Math.max(3, 10 - filmGrain * 0.1)}px`
              }}
            />

            {/* Center Scene Composition Overlay */}
            <div className="relative z-10 text-center space-y-3 p-6 max-w-xl">
              <span className="text-[11px] font-mono tracking-widest text-amber-400 uppercase bg-black/60 px-3 py-1 rounded backdrop-blur border border-amber-500/30">
                SCENE // {currentCue.id} &bull; {aspectRatio} ANAMORPHIC
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white drop-shadow-lg">
                {currentCue.title}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 font-mono drop-shadow">
                {currentCue.description}
              </p>
            </div>

            {/* Corner Framing Reticle */}
            <div className="absolute top-4 left-4 font-mono text-[10px] text-neutral-400 bg-black/70 px-2 py-1 rounded border border-neutral-800">
              {currentCue.lens}
            </div>
            <div className="absolute top-4 right-4 font-mono text-[10px] text-neutral-400 bg-black/70 px-2 py-1 rounded border border-neutral-800">
              COLOR PROFILE: {activeLut.toUpperCase()}
            </div>
          </div>

          {/* Timeline & LUT Controls */}
          <div className="w-full mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* LUT Switcher */}
            <div className="md:col-span-8 flex flex-wrap gap-2">
              {(["teal-orange", "technicolor", "bleach-bypass", "monochrome-35mm"] as const).map((lut) => (
                <button
                  key={lut}
                  onClick={() => setActiveLut(lut)}
                  className={`px-3 py-1.5 rounded text-xs font-mono font-bold uppercase transition-all ${
                    activeLut === lut
                      ? "bg-amber-500 text-black"
                      : "bg-[#14141c] text-neutral-400 border border-[#252533] hover:text-white"
                  }`}
                >
                  LUT: {lut.replace("-", " ")}
                </button>
              ))}
            </div>

            {/* Grain Slider */}
            <div className="md:col-span-4 flex items-center gap-3 font-mono text-xs bg-[#14141c] p-2 rounded border border-[#252533]">
              <span className="text-neutral-400 text-[10px]">35MM GRAIN:</span>
              <input 
                type="range"
                min="0"
                max="100"
                value={filmGrain}
                onChange={(e) => setFilmGrain(parseInt(e.target.value))}
                className="w-full accent-amber-500 bg-[#252535]"
              />
              <span className="text-amber-400 font-bold">{filmGrain}%</span>
            </div>
          </div>
        </div>

        {/* Scene Cue Slate Selection Grid */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase font-mono text-white">
            SCENE CUE LEDGER // TAKE BREAKDOWN
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {sceneCues.map((cue) => {
              const isSelected = cue.id === selectedCueId;
              return (
                <button
                  key={cue.id}
                  onClick={() => setSelectedCueId(cue.id)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    isSelected
                      ? "border-amber-500 bg-[#161622] shadow-lg"
                      : "border-[#1e1e2c] bg-[#0e0e16] hover:border-neutral-700"
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-mono text-neutral-500 mb-2">
                    <span className="text-amber-400 font-bold">{cue.id}</span>
                    <span>{cue.timecode}</span>
                  </div>
                  <h4 className="font-black text-sm text-white uppercase mb-2">{cue.title}</h4>
                  <div className="text-xs font-mono text-neutral-400 space-y-1">
                    <div>LENS: <strong className="text-neutral-200">{cue.focalLength}</strong></div>
                    <div>LIGHTING: <strong className="text-neutral-200">{cue.lighting}</strong></div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="cinematic" />
    </div>
  );
};

export default CinematicWidescreenFilmExperienceWebsite;
