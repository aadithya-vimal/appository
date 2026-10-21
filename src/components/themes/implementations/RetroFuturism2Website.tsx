"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface RetroFuturism2WebsiteProps {
  isStandalone?: boolean;
}

const dossiers = [
  {
    era: "1983",
    title: "Vector Sun Horizon",
    sub: "Segmented Neon Sphere",
    desc: "Horizontal striped solar disc sinking behind violet wireframe mountain silhouettes.",
    file: "FILE: VIS-83-A",
  },
  {
    era: "1984",
    title: "FM Synthesis Arp",
    sub: "Yamaha DX7 Bassline",
    desc: "Crisp 16th-note arpeggiated synth bassline synchronized to vintage Oberheim DMX drum machines.",
    file: "FILE: AUD-84-C",
  },
  {
    era: "1985",
    title: "Chrome Monogram",
    sub: "Dual Metallic Sheen",
    desc: "Razor-sharp serif display type treated with diagonal light flares and deep horizon reflections.",
    file: "FILE: TYP-85-B",
  },
];

export const RetroFuturism2Website: React.FC<RetroFuturism2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [activeEra, setActiveEra] = useState("1984");

  return (
    <div className="relative min-h-screen w-full bg-[#0E001A] text-[#F3E8FF] font-sans selection:bg-[#FF007F] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#FF007F] to-[#7928CA] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:opacity-90 transition-all shadow-[0_0_20px_rgba(255,0,127,0.5)]"
        >
          ← APPOSITORY // SYNTH-GRID
        </a>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,0,127,0.15)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-40 bg-[linear-gradient(to_top,rgba(255,0,127,0.12),transparent)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-10 pt-16">
        <div className="border border-[#FF007F]/40 bg-[#1E0038]/80 backdrop-blur-sm">
          <div className={`flex flex-wrap ${isMobileView ? "flex-col" : "flex-row"} divide-y divide-[#FF007F]/20 ${isMobileView ? "" : "divide-x"}`}>
            {[
              ["DOSSIER", "NEON-HORIZON/84"],
              ["ORIGIN", "SYNTHWAVE GRID // HIGHWAY 101 AT DUSK"],
              ["STAMPED", "NEON HORIZON 1984"],
              ["CLEARANCE", "OUTRUN · CLASSIFIED"],
            ].map(([k, v], i) => (
              <div key={k} className={`px-5 py-3 ${i === 1 ? "flex-1" : ""}`}>
                <div className="text-[9px] font-mono uppercase tracking-[0.3em] text-[#00F0FF] font-black">{k}</div>
                <div className="text-[11px] font-mono uppercase text-purple-200/80 mt-0.5">{v}</div>
              </div>
            ))}
          </div>

          <div className="px-6 sm:px-10 py-10 border-t border-[#FF007F]/30 space-y-4">
            <h1 className="text-5xl sm:text-8xl font-black uppercase italic tracking-tight bg-gradient-to-r from-[#FF007F] via-[#FF8800] to-[#00F0FF] bg-clip-text text-transparent">
              Neon Horizon
            </h1>
            <p className="text-xs sm:text-sm text-purple-200/80 max-w-xl leading-relaxed font-mono">
              Laser grid perspective horizon, chrome reflective typography, analog Roland Juno-106 chorus pads, and 120 BPM driving basslines.
            </p>
          </div>
        </div>

        <section className="space-y-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#00F0FF] font-black flex justify-between">
            <span>HORIZONTAL ERA TIMELINE</span>
            <span className="text-purple-400/60">DRAG → 1983–1985</span>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-[3.25rem] h-px bg-gradient-to-r from-[#FF007F] via-[#FF8800] to-[#00F0FF]" />
            <div className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory">
              {dossiers.map((d) => (
                <button
                  key={d.era}
                  onClick={() => setActiveEra(d.era)}
                  className={`snap-start shrink-0 w-72 sm:w-80 text-left pt-0 transition-opacity ${
                    activeEra === d.era ? "opacity-100" : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <div className="flex items-center gap-3 h-16">
                    <span
                      className={`w-4 h-4 rounded-full border-2 ${
                        activeEra === d.era
                          ? "bg-[#FF007F] border-[#FF8800] shadow-[0_0_16px_#FF007F]"
                          : "bg-[#0E001A] border-[#FF007F]/60"
                      }`}
                    />
                    <span className="text-2xl font-black italic font-mono text-[#FF8800]">{d.era}</span>
                  </div>
                  <div
                    className={`p-5 rounded-xl bg-[#1A0030] border space-y-2 ${
                      activeEra === d.era ? "border-[#00F0FF] shadow-[0_0_30px_rgba(0,240,255,0.25)]" : "border-[#FF007F]/30"
                    }`}
                  >
                    <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest block font-bold">
                      {d.sub}
                    </span>
                    <h3 className="text-lg font-black uppercase italic text-white">{d.title}</h3>
                    <p className="text-xs text-purple-200/60 leading-relaxed font-mono">{d.desc}</p>
                    <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-purple-400/50 pt-1 block">
                      {d.file} · {activeEra === d.era ? "OPEN" : "ARCHIVED"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-[#FF007F]/20 pt-4 flex flex-wrap justify-between gap-2 text-xs font-mono text-purple-400/50 uppercase tracking-widest font-bold">
          <span>DRIVE INTO THE NIGHT</span>
          <span>CASSETTE TAPE PLAYBACK: DOLBY STEREO</span>
        </footer>
      </div>
    </div>
  );
};
