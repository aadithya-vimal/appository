"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Film, 
  Play, 
  Calendar, 
  Clock, 
  Award, 
  Sparkles, 
  Ticket, 
  Info,
  Maximize2,
  Tv
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FilmProps {
  isStandalone?: boolean;
}

export const CinemathequeIndependentFilmArchiveWebsite: React.FC<FilmProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedFilm, setSelectedFilm] = useState(0);
  const [aspectRatio, setAspectRatio] = useState<"4:3" | "1.85:1" | "2.39:1">("2.39:1");

  const films = [
    {
      id: "FILM-401",
      title: "Solitary Drift in the Sub-Arctic",
      director: "Jonas Lindqvist",
      country: "Sweden / Iceland",
      year: "2026",
      runtime: "114 min",
      gauge: "35mm Eastman 5219 Photochemical",
      ratio: "2.39:1 Anamorphic",
      synopsis: "An atmospheric study of an isolated glaciologist in northern Lapland whose radio receiver begins capturing broadcasts from an unknown frequency.",
      laurels: ["Cannes Palme d'Or Nominee", "Venice Silver Lion Best Cinematography"],
      showtimes: ["14:30", "17:45", "20:30"]
    },
    {
      id: "FILM-402",
      title: "The Neon Necropolis",
      director: "Aoi Takahashi",
      country: "Japan / France",
      year: "2025",
      runtime: "98 min",
      gauge: "16mm Kodak Vision3 Reversal",
      ratio: "1.85:1 Flat",
      synopsis: "In a rain-drenched Shinjuku sub-level, an archival sound recordist uncovers magnetic tape recordings left behind by a vanished 1970s avant-garde collective.",
      laurels: ["Berlinale Forum Winner", "Toronto TIFF Vanguard Selection"],
      showtimes: ["16:00", "19:15", "21:45"]
    },
    {
      id: "FILM-403",
      title: "Chronicle of a Vanishing Coast",
      director: "Mateo Rossi",
      country: "Italy",
      year: "2025",
      runtime: "132 min",
      gauge: "4K Photochemical Restoration (1974)",
      ratio: "4:3 Academy",
      synopsis: "The definitive 4K restoration of Rossi's poetic documentary observing the seasonal rhythms of Mediterranean salt pan workers.",
      laurels: ["BFI Restoration Award", "Locarno Golden Leopard Tribute"],
      showtimes: ["13:00", "15:30", "18:00"]
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0a0a0c] text-neutral-200 font-serif antialiased selection:bg-amber-600 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="film" isStandalone={isStandalone} />
      <div id="hero">
      {/* Cinematheque Header */}
      <header className="border-b border-neutral-800 bg-[#0a0a0c]/90 backdrop-blur px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-amber-500 text-black rounded flex items-center justify-center font-bold text-xs">
            <Film className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-widest uppercase text-white font-sans">
              CINÉMATHÈQUE ÉTOILE
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
              REPERTORY CINEMA &amp; 35MM ARCHIVE • EST. 1964
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-neutral-900 border border-neutral-800 p-1 rounded font-mono text-xs">
          <span className="text-[10px] text-neutral-500 px-2 uppercase">ASPECT:</span>
          {(["4:3", "1.85:1", "2.39:1"] as const).map((r) => (
            <button
              key={r}
              onClick={() => setAspectRatio(r)}
              className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                aspectRatio === r ? "bg-amber-500 text-black" : "text-neutral-400 hover:text-white"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        <button className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-xs uppercase tracking-wider rounded transition-all flex items-center space-x-1.5">
          <Ticket className="w-3.5 h-3.5" />
          <span>BUY PASS</span>
        </button>
      </header>

      {/* Main Feature Screening Showcase */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        <section className="relative border border-neutral-800 bg-neutral-950 p-6 lg:p-10 rounded-xl shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center space-x-2 text-xs font-mono text-amber-400 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NOW SCREENING IN AUDITORIUM 01</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight leading-tight">
                {films[selectedFilm].title}
              </h2>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-neutral-400 border-y border-neutral-800 py-2.5">
                <span>DIR: <strong className="text-neutral-200">{films[selectedFilm].director}</strong></span>
                <span>•</span>
                <span>{films[selectedFilm].country} ({films[selectedFilm].year})</span>
                <span>•</span>
                <span>{films[selectedFilm].runtime}</span>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-sans font-light">
                {films[selectedFilm].synopsis}
              </p>

              {/* Laurels */}
              <div className="flex flex-wrap gap-2 pt-1">
                {films[selectedFilm].laurels.map((laurel, i) => (
                  <span key={i} className="inline-flex items-center space-x-1 bg-amber-950/40 border border-amber-600/30 text-amber-300 px-2.5 py-1 text-xs font-mono rounded">
                    <Award className="w-3 h-3 text-amber-400" />
                    <span>{laurel}</span>
                  </span>
                ))}
              </div>

              {/* Showtimes Selector */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-mono uppercase text-neutral-500">TODAY&apos;S SCREENING SLOTS (35MM PROJECTION):</span>
                <div className="flex gap-2 font-mono text-xs">
                  {films[selectedFilm].showtimes.map((slot) => (
                    <button key={slot} className="px-4 py-2 bg-neutral-900 hover:bg-amber-500 hover:text-black border border-neutral-700 text-white font-bold rounded transition-all">
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Screen Cinema Mockup */}
            <div className="lg:col-span-6">
              <div className="w-full bg-black border border-neutral-800 p-4 rounded-xl flex flex-col items-center justify-center min-h-[300px] shadow-2xl relative overflow-hidden group">
                <div 
                  className="w-full bg-gradient-to-tr from-amber-950/40 via-neutral-900 to-black border border-neutral-700/80 flex flex-col items-center justify-center p-6 transition-all duration-300"
                  style={{
                    aspectRatio: aspectRatio === "4:3" ? "4/3" : aspectRatio === "1.85:1" ? "1.85/1" : "2.39/1"
                  }}
                >
                  <div className="w-12 h-12 rounded-full bg-amber-500 text-black flex items-center justify-center cursor-pointer group-hover:scale-110 transition-transform shadow-lg shadow-amber-500/30 mb-3">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </div>
                  <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest text-center">
                    OFFICIAL 4K ARCHIVAL TRAILER
                  </div>
                </div>

                <div className="w-full flex justify-between items-center text-[10px] font-mono text-neutral-500 pt-3 border-t border-neutral-900 mt-2">
                  <span>PRINT: {films[selectedFilm].gauge}</span>
                  <span>RATIO: {aspectRatio}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Film Repertory Calendar */}
        <section className="space-y-4">
          <div className="flex justify-between items-end border-b border-neutral-800 pb-3">
            <h3 className="text-xl font-serif text-white">This Week in the Cinémathèque</h3>
            <span className="text-xs font-mono text-neutral-500">CURATED REPERTORY PROGRAM</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {films.map((f, idx) => (
              <div
                key={f.id}
                onClick={() => setSelectedFilm(idx)}
                className={`p-5 rounded-lg border cursor-pointer transition-all ${
                  selectedFilm === idx
                    ? "bg-neutral-900 border-amber-500 shadow-xl ring-1 ring-amber-500/40"
                    : "bg-neutral-950 border-neutral-800/80 hover:border-neutral-700"
                }`}
              >
                <div className="flex justify-between items-center text-xs font-mono text-neutral-500 mb-2">
                  <span>0{idx + 1}</span>
                  <span className="text-amber-400">{f.year}</span>
                </div>
                <h4 className="text-base font-serif font-bold text-white mb-1 line-clamp-1">{f.title}</h4>
                <p className="text-xs font-sans text-neutral-400">{f.director}</p>
                <div className="text-[11px] font-mono text-neutral-500 mt-4 pt-3 border-t border-neutral-800">
                  {f.gauge}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="film" footerNote={"© 2026 CINÉMATHÈQUE ÉTOILE // ARCHIVE DU FILM INTERNATIONAL"} />
    </div>
  );
};
