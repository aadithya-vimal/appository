"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Play, 
  Pause, 
  Disc, 
  Calendar, 
  ShoppingBag, 
  Volume2, 
  Radio, 
  ExternalLink,
  Sparkles,
  Flame,
  Ticket,
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MusicArtistProps {
  isStandalone?: boolean;
}

export const ExperimentalElectronicMusicArtistWebsite: React.FC<MusicArtistProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState("01. RESONANCE HYPERION");
  const [bpm, setBpm] = useState(138);
  const [audioBars, setAudioBars] = useState<number[]>([40, 65, 85, 30, 95, 55, 75, 45, 90, 60, 35, 80]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setAudioBars(Array.from({ length: 16 }, () => Math.floor(Math.random() * 85 + 15)));
    }, 120);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const discography = [
    { title: "SYNAPTIC VOID (LP)", year: "2026", label: "Warp / Ghostly Int.", tracks: 12, format: "2x 180g Clear Vinyl", color: "from-purple-900 to-black" },
    { title: "NEO-TOKYO DRIFT (EP)", year: "2025", label: "Hyperdub", tracks: 5, format: "Limited Cassette + FLAC", color: "from-cyan-900 to-black" },
    { title: "SUB-BASS TOPOLOGIES", year: "2024", label: "Raster-Noton", tracks: 8, format: "Gatefold 12\" Vinyl", color: "from-amber-900 to-black" }
  ];

  const tourDates = [
    { date: "OCT 14", city: "BERLIN, DE", venue: "Berghain / Panorama Bar", status: "SOLD OUT" },
    { date: "OCT 22", city: "AMSTERDAM, NL", venue: "ADE • Gashouder", status: "FEW TICKETS" },
    { date: "NOV 04", city: "TOKYO, JP", venue: "Contact Tokyo", status: "AVAILABLE" },
    { date: "NOV 18", city: "LONDON, UK", venue: "Printworks Redux", status: "SOLD OUT" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#050508] text-neutral-100 font-mono antialiased selection:bg-purple-600 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="music-artist" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Banner */}
      <header className="border-b border-neutral-800 bg-[#050508]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center font-black text-black text-xs animate-pulse">
            ≋
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest uppercase text-white">
              KINETIX // AURAL SYSTEMS
            </h1>
            <p className="text-[10px] text-neutral-500 uppercase">EXPERIMENTAL MODULAR SYNTHESIS &amp; LIVE AV</p>
          </div>
        </div>

        {/* Live Audio Player Widget */}
        <div className="hidden md:flex items-center space-x-4 bg-neutral-900 border border-neutral-800 px-4 py-1.5 rounded-full">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="h-6 w-6 rounded-full bg-purple-500 hover:bg-purple-400 text-black flex items-center justify-center"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5 fill-current" />}
          </button>
          <span className="text-xs text-purple-300 font-bold">{activeTrack}</span>
          <div className="flex items-end space-x-0.5 h-4 w-16">
            {audioBars.slice(0, 8).map((bar, i) => (
              <div key={i} className="flex-1 bg-purple-500 transition-all duration-75" style={{ height: `${bar}%` }} />
            ))}
          </div>
          <span className="text-[10px] text-neutral-500">{bpm} BPM</span>
        </div>

        <button className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider rounded transition-all">
          STREAM ON BANDCAMP
        </button>
      </header>

      {/* Hero Visualizer */}
      <section className="max-w-6xl mx-auto px-6 py-12 lg:py-16 space-y-8">
        <div className="relative rounded-2xl border border-neutral-800 bg-gradient-to-b from-purple-950/30 to-black p-8 lg:p-12 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs text-purple-400 border border-purple-500/30 bg-purple-500/10 px-3 py-1 uppercase tracking-widest font-bold inline-block">
                NEW ALBUM OUT WORLDWIDE
              </span>
              <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight uppercase leading-none">
                Synaptic Void
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-sans font-light">
                An immersive 12-track sonic exploration constructed on custom analog Eurorack synthesizers, resonant metallic filters, and granular sub-bass algorithms.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button 
                  onClick={() => setIsPlaying(true)}
                  className="px-6 py-3 bg-white hover:bg-neutral-200 text-black font-bold text-xs uppercase rounded flex items-center space-x-2 transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>PLAY FULL ALBUM</span>
                </button>
                <button className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 font-bold text-xs uppercase rounded flex items-center space-x-2">
                  <ShoppingBag className="w-4 h-4" />
                  <span>ORDER 180G VINYL ($38)</span>
                </button>
              </div>
            </div>

            {/* Vinyl Record Mockup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-purple-900 via-neutral-950 to-neutral-900 border-4 border-neutral-800 p-8 flex items-center justify-center shadow-2xl group cursor-pointer animate-spin" style={{ animationDuration: isPlaying ? "3s" : "30s" }}>
                {/* Grooves */}
                <div className="w-full h-full rounded-full border border-neutral-800/80 flex items-center justify-center">
                  <div className="w-3/4 h-3/4 rounded-full border border-neutral-800 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-purple-600 flex flex-col items-center justify-center text-center p-2">
                      <div className="text-[9px] font-black text-black">SYNAPTIC VOID</div>
                      <div className="text-[7px] text-black/80">SIDE A • 33 RPM</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Tour Dates */}
        <section className="space-y-4">
          <div className="flex justify-between items-end border-b border-neutral-800 pb-3">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-purple-400" />
              <span>LIVE AV TOUR 2026</span>
            </h3>
            <span className="text-xs text-neutral-500">4 DATES CONFIRMED</span>
          </div>

          <div className="space-y-2">
            {tourDates.map((tour, idx) => (
              <div key={idx} className="p-4 rounded border border-neutral-800/80 bg-neutral-950 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 hover:border-purple-500 transition-all">
                <div className="flex items-center space-x-4">
                  <span className="text-purple-400 font-bold text-sm w-16">{tour.date}</span>
                  <div>
                    <div className="text-white font-bold text-sm">{tour.city}</div>
                    <div className="text-xs text-neutral-500">{tour.venue}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className={`text-[10px] px-2 py-0.5 font-bold uppercase rounded ${
                    tour.status === "SOLD OUT" ? "bg-red-950 text-red-400 border border-red-800" :
                    tour.status === "FEW TICKETS" ? "bg-amber-950 text-amber-400 border border-amber-800" :
                    "bg-emerald-950 text-emerald-400 border border-emerald-800"
                  }`}>
                    {tour.status}
                  </span>
                  <button className="px-3 py-1.5 bg-neutral-900 hover:bg-purple-600 hover:text-black border border-neutral-700 text-xs font-bold transition-all">
                    TICKETS
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="music-artist" footerNote={"© 2026 KINETIX SOUND RECORDINGS // LICENSED UNDER INDEPENDENT CREATIVE GUILD"} />
    </div>
  );
};
