"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Clock, 
  Calendar, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Layers, 
  Compass,
  Milestone,
  ArrowRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TimelineProps {
  isStandalone?: boolean;
}

export const InteractiveChronologicalTimelineExplorerWebsite: React.FC<TimelineProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeEra, setActiveEra] = useState(1);

  const timelineEvents = [
    {
      year: "1969",
      date: "October 29, 1969",
      title: "First ARPANET Message Transmitted",
      category: "Computer Science Genesis",
      desc: "Charley Kline sends the first packet transmission ('LO') from UCLA to Stanford Research Institute over SDS Sigma 7 host.",
      tag: "FOUNDATION"
    },
    {
      year: "1989",
      date: "March 12, 1989",
      title: "World Wide Web Architecture Proposed",
      category: "Global Hypertext Protocol",
      desc: "Tim Berners-Lee publishes 'Information Management: A Proposal' at CERN, laying out HTTP, HTML, and universal URI addressing.",
      tag: "INFLECTION"
    },
    {
      year: "1993",
      date: "April 22, 1993",
      title: "NCSA Mosaic Browser 1.0 Release",
      category: "Consumer Web Interface",
      desc: "Marc Andreessen and Eric Bina release Mosaic, introducing inline graphics and intuitive point-and-click graphical browsing.",
      tag: "MASS ADOPTION"
    },
    {
      year: "2008",
      date: "October 31, 2008",
      title: "Bitcoin Whitepaper Published",
      category: "Decentralized Consensus",
      desc: "Satoshi Nakamoto releases the Bitcoin whitepaper, introducing peer-to-peer cryptographic electronic cash and proof-of-work blockchain.",
      tag: "PARADIGM SHIFT"
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0d0f14] text-neutral-100 font-sans antialiased selection:bg-indigo-600 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="timeline-interface" isStandalone={isStandalone} />
      <div id="hero">
      {/* Timeline Header */}
      <header className="border-b border-neutral-800 bg-[#12151d] px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white text-xs">
            <Milestone className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              CHRONOS // EPOCH TIMELINE EXPLORER
            </h1>
            <p className="text-[10px] text-neutral-400 font-mono">NON-LINEAR DIGITAL COMPUTATION MILESTONES (1969 — 2026)</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs text-neutral-400">
          <Clock className="w-3.5 h-3.5 text-indigo-400" />
          <span>4 MAJOR EPOCHS</span>
        </div>
      </header>

      {/* Main Interactive Timeline Canvas */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Horizontal Timeline Scrubber Navigation */}
        <section className="border border-neutral-800 bg-neutral-950 p-6 rounded-2xl space-y-6 shadow-xl">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-500 border-b border-neutral-800 pb-3">
            <span>SCRUB CHRONOLOGY:</span>
            <span>YEAR: {timelineEvents[activeEra].year}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {timelineEvents.map((evt, idx) => (
              <button
                key={evt.year}
                onClick={() => setActiveEra(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all font-mono ${
                  activeEra === idx
                    ? "bg-indigo-950/60 border-indigo-500 shadow-lg ring-1 ring-indigo-500/40"
                    : "bg-neutral-900 border-neutral-800 hover:border-neutral-700"
                }`}
              >
                <span className={`text-xs font-bold block ${activeEra === idx ? "text-indigo-400" : "text-neutral-400"}`}>
                  {evt.year}
                </span>
                <span className="text-xs font-sans text-neutral-200 line-clamp-1 mt-1">{evt.title}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Active Milestone Card Focus */}
        <section className="border border-neutral-800 bg-gradient-to-br from-neutral-950 to-indigo-950/20 p-8 rounded-2xl space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-neutral-800/80 pb-4">
            <div>
              <span className="text-xs font-mono bg-indigo-950 border border-indigo-700 text-indigo-300 px-3 py-1 rounded-full font-bold">
                {timelineEvents[activeEra].tag}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white mt-3">
                {timelineEvents[activeEra].title}
              </h2>
            </div>

            <div className="text-right font-mono">
              <span className="text-3xl sm:text-5xl font-black text-indigo-400">{timelineEvents[activeEra].year}</span>
              <div className="text-xs text-neutral-400 mt-1">{timelineEvents[activeEra].date}</div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-500">DISCIPLINE:</span>
            <div className="text-sm font-semibold text-cyan-400 font-mono">{timelineEvents[activeEra].category}</div>
          </div>

          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-light">
            {timelineEvents[activeEra].desc}
          </p>

          <div className="flex justify-between items-center pt-6 border-t border-neutral-800/80">
            <button
              onClick={() => setActiveEra(Math.max(0, activeEra - 1))}
              disabled={activeEra === 0}
              className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 rounded-lg text-xs font-mono flex items-center space-x-2 border border-neutral-700 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>PREVIOUS MILESTONE</span>
            </button>
            <button
              onClick={() => setActiveEra(Math.min(timelineEvents.length - 1, activeEra + 1))}
              disabled={activeEra === timelineEvents.length - 1}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-white rounded-lg text-xs font-mono flex items-center space-x-2 transition-all font-bold"
            >
              <span>NEXT MILESTONE</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="timeline-interface" footerNote={"© 2026 CHRONOS COMPUTATION HISTORICAL ARCHIVE // OPEN EDUCATIONAL RESOURCE"} />
    </div>
  );
};
