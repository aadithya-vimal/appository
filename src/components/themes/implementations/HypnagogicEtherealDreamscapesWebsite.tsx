"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Cloud, 
  Moon, 
  Sparkles, 
  Activity, 
  Music, 
  Sliders, 
  Layers, 
  Feather, 
  Eye, 
  RotateCw,
  Wind
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DreamLog {
  id: string;
  stage: "REM Sleep" | "Hypnagogia" | "Lucid Phase";
  frequency: string;
  depthScore: number;
  title: string;
  description: string;
}

interface DreamlikeProps {
  isStandalone?: boolean;
}

export const HypnagogicEtherealDreamscapesWebsite: React.FC<DreamlikeProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeFrequency, setActiveFrequency] = useState<"Alpha (8-12Hz)" | "Theta (4-8Hz)" | "Delta (0.5-4Hz)">("Theta (4-8Hz)");
  const [selectedDreamId, setSelectedDreamId] = useState<string>("DRM-01");
  const [lucidityLevel, setLucidityLevel] = useState<number>(78);

  const dreamLogs: DreamLog[] = [
    {
      id: "DRM-01",
      stage: "Hypnagogia",
      frequency: "6.4 Hz Theta",
      depthScore: 84,
      title: "THE FLOATING ARCHIPELAGO OF VIOLET MIST",
      description: "Stepping off a marble balcony into weightless lavender fog where crystalline waterfalls flow upwards toward dual moons."
    },
    {
      id: "DRM-02",
      stage: "Lucid Phase",
      frequency: "10.2 Hz Alpha-Theta",
      depthScore: 92,
      title: "ARCHITECTURE OF WHISPERING MIRRORS",
      description: "Infinite hallways of frameless silver mirrors reflecting future memories before they happen in slow chromatic pulses."
    },
    {
      id: "DRM-03",
      stage: "REM Sleep",
      frequency: "4.8 Hz Deep Theta",
      depthScore: 76,
      title: "AURORA CETACEAN FLIGHT",
      description: "Bioluminescent luminous whales gliding silently across the cloud ceiling of an underwater cathedral."
    }
  ];

  const currentDream = dreamLogs.find((d) => d.id === selectedDreamId) || dreamLogs[0];

  return (
    <div className={`min-h-screen bg-[#110d21] text-[#e8e2fa] font-sans selection:bg-purple-400 selection:text-black relative overflow-x-clip ${isStandalone ? "" : "p-2"}`}>
      <ThemeNavbar slug="dreamlike" isStandalone={isStandalone} />
      <div id="hero">
      {/* Background Soft Pastel Aurora Glow */}
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-pink-500/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Dreamscape Header */}
      <header className="border-b border-purple-900/40 bg-[#16112c]/80 backdrop-blur px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-400 to-pink-300 flex items-center justify-center text-[#110d21] shadow-[0_0_15px_#c084fc]">
              <Moon className="w-4 h-4 text-purple-950" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-wider uppercase text-purple-100 font-mono">
                HYPNAGOGIA // LUCID DREAMSCAPE ENGINE
              </h1>
              <p className="text-[11px] text-purple-300/70 font-mono">
                THETA-WAVE BRAIN OSCILLATION &bull; REM CONSCIOUSNESS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-purple-950/80 border border-purple-700/50 text-purple-200">
              LUCIDITY: {lucidityLevel}%
            </span>
          </div>
        </div>
      </header>

      {/* Main Dream Viewport */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Dream Portal */}
          <div className="lg:col-span-8 bg-[#181332] border border-purple-900/60 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center text-xs font-mono text-purple-300 border-b border-purple-900/50 pb-3">
              <span className="font-bold text-white uppercase">{currentDream.id} // {currentDream.stage}</span>
              <span>{currentDream.frequency}</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight uppercase leading-snug">
                {currentDream.title}
              </h2>
              <p className="text-sm sm:text-base text-purple-200/90 leading-relaxed italic">
                &ldquo;{currentDream.description}&rdquo;
              </p>
            </div>

            {/* Simulated Brainwave Telemetry */}
            <div className="border border-purple-900/50 bg-[#120e26] rounded-2xl p-4 space-y-2">
              <div className="flex justify-between text-xs font-mono text-purple-300">
                <span className="flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-pink-400" />
                  EEG SPECTRAL HARMONICS
                </span>
                <span className="text-pink-300 font-bold">{activeFrequency}</span>
              </div>
              <div className="h-12 w-full flex items-end justify-between gap-1 pt-2">
                {[45, 60, 85, 70, 95, 80, 65, 90, 100, 75, 55, 80, 90, 70, 85, 95, 60, 75, 90, 80].map((h, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-gradient-to-t from-purple-800 to-pink-400 rounded-t-sm"
                    style={{ height: `${h}%` }} 
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 font-mono text-xs">
              {(["Alpha (8-12Hz)", "Theta (4-8Hz)", "Delta (0.5-4Hz)"] as const).map((freq) => (
                <button
                  key={freq}
                  onClick={() => setActiveFrequency(freq)}
                  className={`px-3 py-1.5 rounded-full border transition-all ${
                    activeFrequency === freq
                      ? "bg-purple-600 text-white border-purple-400 shadow-[0_0_15px_#c084fc]"
                      : "bg-[#130f28] text-purple-300 border-purple-900/70 hover:bg-purple-900/40"
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>

          {/* Right Dream Controls */}
          <aside className="lg:col-span-4 bg-[#181332] border border-purple-900/60 rounded-3xl p-6 space-y-6 font-mono text-xs">
            <h3 className="text-sm font-bold uppercase text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              Lucid State Modulation
            </h3>

            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-purple-300">Lucidity Index:</span>
                <span className="text-pink-300 font-bold">{lucidityLevel}%</span>
              </div>
              <input 
                type="range"
                min="10"
                max="100"
                value={lucidityLevel}
                onChange={(e) => setLucidityLevel(parseInt(e.target.value))}
                className="w-full accent-pink-400 bg-purple-950"
              />
            </div>

            <div className="p-4 bg-[#110d24] rounded-2xl border border-purple-900/50 space-y-2">
              <span className="text-purple-400 block text-[11px] font-bold uppercase">SOMNOLOGY SENSORS:</span>
              <div className="text-[11px] text-purple-200/80 space-y-1">
                <div>EYE MOVEMENT: Rapid REM (3.2 Hz)</div>
                <div>CORTICAL TENSION: 0.12 &mu;V</div>
                <div>DREAM DEPTH SCORE: {currentDream.depthScore}/100</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Dream Log Carousel */}
        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase font-mono text-white">
            SOMNIC ODYSSEY LOGS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dreamLogs.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedDreamId(d.id)}
                className={`text-left p-5 rounded-2xl border transition-all ${
                  d.id === selectedDreamId
                    ? "border-pink-400 bg-[#211b42] shadow-lg"
                    : "border-purple-900/50 bg-[#16112c] hover:border-purple-700"
                }`}
              >
                <div className="flex justify-between text-xs font-mono text-purple-400 mb-2">
                  <span>{d.id}</span>
                  <span className="text-pink-300">{d.stage}</span>
                </div>
                <h4 className="font-bold text-sm text-white uppercase mb-1 leading-snug">{d.title}</h4>
                <p className="text-xs text-purple-300/80 line-clamp-2">{d.description}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="dreamlike" />
    </div>
  );
};

export default HypnagogicEtherealDreamscapesWebsite;
