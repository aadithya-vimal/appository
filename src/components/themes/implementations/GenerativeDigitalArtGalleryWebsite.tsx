"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Eye, 
  Sparkles, 
  Layers, 
  ExternalLink, 
  Clock, 
  ShieldCheck, 
  ChevronRight,
  Filter,
  SlidersHorizontal,
  Compass,
  Maximize,
  ArrowRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DigitalArtGalleryProps {
  isStandalone?: boolean;
}

export const GenerativeDigitalArtGalleryWebsite: React.FC<DigitalArtGalleryProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedExhibition, setSelectedExhibition] = useState(0);
  const [activeCategory, setActiveCategory] = useState("all");
  const [isCuratorNotesOpen, setIsCuratorNotesOpen] = useState(false);

  const artworks = [
    {
      id: "ART-801",
      title: "Resonance of the Void #44",
      artist: "Elena Vance (Kinetix Lab)",
      medium: "Autonomous GLSL Raymarching & On-Chain Seed",
      year: "2026",
      currentBid: "14.50 ETH",
      usdEstimate: "$46,250",
      reserveMet: true,
      category: "generative",
      gradient: "from-purple-900 via-indigo-950 to-black",
      curatorNote: "An exploration of recursive geometry where light rays fold around hyper-toroids in infinite vacuum spaces.",
      specs: { dimensions: "4096 × 4096 px", duration: "Infinite Loop", frameRate: "60 FPS" }
    },
    {
      id: "ART-802",
      title: "Chrono-Topography III",
      artist: "Marcus Aurel & Synesthesia AI",
      medium: "Latent Diffusion Feedback & Audio-Spectral Harmonics",
      year: "2026",
      currentBid: "22.00 ETH",
      usdEstimate: "$70,180",
      reserveMet: true,
      category: "ai-latent",
      gradient: "from-amber-900 via-rose-950 to-black",
      curatorNote: "A real-time topography sculpted by 100 years of global meteorological acoustic telemetry data.",
      specs: { dimensions: "7680 × 4320 px (8K)", duration: "24h Cycle", frameRate: "120 FPS" }
    },
    {
      id: "ART-803",
      title: "Syntactic Membrane",
      artist: "Dr. Kenji Sato",
      medium: "Differential Growth Simulation & Vector Field",
      year: "2025",
      currentBid: "9.80 ETH",
      usdEstimate: "$31,260",
      reserveMet: false,
      category: "generative",
      gradient: "from-emerald-950 via-teal-950 to-black",
      curatorNote: "Mimics cellular morphogenesis with high-tension fluid mechanics governed by organic cellular automata.",
      specs: { dimensions: "Vector SVG / GL", duration: "Dynamic", frameRate: "Variable" }
    },
    {
      id: "ART-804",
      title: "Phosphor Memory Leaks",
      artist: "Celine Roche",
      medium: "Cathode Ray Phosphor Decay & Hardware Telemetry",
      year: "2026",
      currentBid: "18.25 ETH",
      usdEstimate: "$58,217",
      reserveMet: true,
      category: "hardware-art",
      gradient: "from-cyan-950 via-blue-950 to-black",
      curatorNote: "Real-time visual transcription of thermal dissipation patterns from quantum superconducting chips.",
      specs: { dimensions: "Interactive WebGL", duration: "Generative Live", frameRate: "90 FPS" }
    }
  ];

  const filteredArtworks = activeCategory === "all" 
    ? artworks 
    : artworks.filter(a => a.category === activeCategory);

  return (
    <div className={`relative min-h-screen bg-[#08080a] text-neutral-200 font-sans antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="digital-art-gallery" isStandalone={isStandalone} />
      <div id="hero">
      {/* Gallery Masthead */}
      <header className="border-b border-neutral-800/80 bg-[#08080a]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="h-8 w-8 rounded-full border border-neutral-700 flex items-center justify-center bg-gradient-to-tr from-purple-500 to-cyan-400">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-base font-serif tracking-widest text-white uppercase">
              GALERIE LUMEN NUMERIQUE
            </h1>
            <p className="text-[10px] tracking-widest text-neutral-400 uppercase font-mono">
              CURATED CONTEMPORARY DIGITAL &amp; GENERATIVE ART
            </p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="hidden md:flex items-center space-x-1 bg-neutral-900/80 p-1 rounded-full border border-neutral-800 text-xs">
          {[
            { id: "all", label: "ALL WORKS" },
            { id: "generative", label: "GENERATIVE" },
            { id: "ai-latent", label: "AI & LATENT" },
            { id: "hardware-art", label: "HARDWARE & DATA" }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-[11px] font-mono tracking-wider transition-all ${
                activeCategory === cat.id
                  ? "bg-neutral-100 text-black font-semibold shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3">
          <button className="px-4 py-1.5 text-xs font-mono bg-white text-black font-medium hover:bg-neutral-200 transition-all rounded-sm flex items-center space-x-2">
            <span>COLLECTOR PASS</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Exhibition Feature */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="relative rounded-xl border border-neutral-800/80 overflow-hidden bg-gradient-to-b from-neutral-900/40 to-neutral-950 p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Artwork Render Spotlight Canvas */}
            <div className="lg:col-span-7 relative group">
              <div className={`w-full aspect-[4/3] rounded-lg bg-gradient-to-br ${artworks[selectedExhibition].gradient} border border-neutral-700/60 p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden`}>
                {/* Procedural Canvas Ornament */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_70%)] pointer-events-none" />
                <div className="flex justify-between items-start z-10">
                  <span className="text-xs font-mono bg-black/60 backdrop-blur px-3 py-1 rounded border border-neutral-700 text-neutral-300">
                    EXHIBITION LOT #{artworks[selectedExhibition].id}
                  </span>
                  <button className="h-8 w-8 bg-black/60 backdrop-blur rounded flex items-center justify-center border border-neutral-700 text-neutral-300 hover:text-white transition-all">
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>

                {/* Ambient Center Graphic */}
                <div className="text-center py-12 z-10">
                  <div className="inline-block p-6 rounded-full border border-neutral-700/80 bg-black/30 backdrop-blur-md mb-4 shadow-inner">
                    <div className="w-20 h-20 rounded-full border border-dashed border-neutral-400 animate-spin" style={{ animationDuration: "20s" }} />
                  </div>
                  <div className="text-xs font-mono text-neutral-400 tracking-widest uppercase">
                    LIVE SHADER RENDER // SEED 0x9482F
                  </div>
                </div>

                <div className="flex justify-between items-end z-10 text-xs font-mono text-neutral-400 border-t border-neutral-800/60 pt-4 bg-black/30 backdrop-blur px-4 py-2 rounded">
                  <span>{artworks[selectedExhibition].specs.dimensions}</span>
                  <span>{artworks[selectedExhibition].specs.duration}</span>
                  <span className="text-emerald-400">{artworks[selectedExhibition].specs.frameRate}</span>
                </div>
              </div>
            </div>

            {/* Artwork Metadata & Auction Ledger */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="flex items-center space-x-2 text-xs font-mono text-purple-400 tracking-wider uppercase mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>CURATOR&apos;S CHOICE // LOT 01</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
                  {artworks[selectedExhibition].title}
                </h2>
                <p className="text-sm font-sans text-neutral-400 mt-2">
                  By <span className="text-neutral-200 font-semibold">{artworks[selectedExhibition].artist}</span>, {artworks[selectedExhibition].year}
                </p>
                <p className="text-xs font-mono text-neutral-500 mt-1">
                  Medium: {artworks[selectedExhibition].medium}
                </p>
              </div>

              {/* Curator Statement Box */}
              <div className="bg-neutral-900/60 border border-neutral-800 p-4 rounded-lg space-y-2">
                <div className="text-xs font-mono text-neutral-400 uppercase tracking-wider flex items-center justify-between">
                  <span>CURATORIAL DISCOURSE</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-sans italic">
                  &ldquo;{artworks[selectedExhibition].curatorNote}&rdquo;
                </p>
              </div>

              {/* Bidding Block */}
              <div className="border border-neutral-800 bg-neutral-950 p-5 rounded-lg space-y-4">
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">CURRENT HIGHEST BID</span>
                    <div className="text-2xl font-bold font-mono text-white mt-0.5">
                      {artworks[selectedExhibition].currentBid}
                    </div>
                    <span className="text-xs text-neutral-400 font-mono">≈ {artworks[selectedExhibition].usdEstimate}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">AUCTION CLOSES IN</span>
                    <div className="text-sm font-mono text-amber-400 flex items-center space-x-1 justify-end mt-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>03h : 42m : 19s</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-white hover:bg-neutral-200 text-black font-mono text-xs font-bold uppercase rounded tracking-wider transition-all">
                    PLACE BID ON-CHAIN
                  </button>
                  <button className="px-4 py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 font-mono text-xs rounded transition-all">
                    VIEW CONTRACT
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Roster Grid */}
      <section className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <div className="flex justify-between items-end border-b border-neutral-800 pb-4">
          <div>
            <h3 className="text-xl font-serif text-white">Current Exhibition Catalog</h3>
            <p className="text-xs text-neutral-400 font-mono mt-1">
              AUTONOMOUS GENERATIVE SYSTEMS &amp; MACHINE POETRY (SUMMER 2026)
            </p>
          </div>
          <span className="text-xs font-mono text-neutral-500">{filteredArtworks.length} WORKS CATALOGUED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredArtworks.map((art, idx) => (
            <div
              key={art.id}
              onClick={() => setSelectedExhibition(idx)}
              className={`rounded-lg border p-4 cursor-pointer transition-all ${
                selectedExhibition === idx
                  ? "border-neutral-400 bg-neutral-900/80 shadow-lg ring-1 ring-neutral-400"
                  : "border-neutral-800/80 bg-neutral-950 hover:border-neutral-700"
              }`}
            >
              <div className={`w-full aspect-square rounded bg-gradient-to-br ${art.gradient} border border-neutral-700/50 p-4 mb-4 flex flex-col justify-between relative overflow-hidden group`}>
                <span className="text-[10px] font-mono bg-black/60 px-2 py-0.5 rounded text-neutral-300 w-fit">
                  {art.id}
                </span>
                <div className="text-center font-mono text-[10px] text-neutral-400 opacity-60 group-hover:opacity-100 transition-opacity">
                  CLICK TO PREVIEW
                </div>
                <div className="text-[10px] font-mono text-neutral-400 text-right">
                  {art.specs.frameRate}
                </div>
              </div>

              <h4 className="text-base font-serif text-white font-medium line-clamp-1">{art.title}</h4>
              <p className="text-xs text-neutral-400 font-sans mt-0.5 line-clamp-1">{art.artist}</p>
              
              <div className="flex justify-between items-center mt-4 pt-3 border-t border-neutral-800/80 text-xs font-mono">
                <span className="text-neutral-500">BID</span>
                <span className="text-white font-bold">{art.currentBid}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Institutional Footer */}
      </div>
      <ThemeEcosystemSuite slug="digital-art-gallery" footerNote={"GALERIE LUMEN NUMERIQUE // PARIS • TOKYO • NEW YORK • ETHEREUM ALL TRANSACTIONS ARE RECORDED IMMUTABLY VIA SMART CONTRACT PROTOCOL"} />
    </div>
  );
};
