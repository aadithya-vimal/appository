"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Wind, Mountain as MountainIcon, Shield } from "lucide-react";

export const MountainWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#161D26] text-[#E8EFF6] font-mono selection:bg-[#78A1BB] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#78A1BB] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // ALPINE-PEAK
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-slate-600 rounded-3xl bg-[#1F2937] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#78A1BB] uppercase tracking-[0.3em] font-bold border-b border-slate-700 pb-3">
            <span>HIGH ALPINE EXPEDITION BASE // VALAIS ALPS</span>
            <span>SUMMIT ELEVATION: 4,478 METERS</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Granite &amp;<br /><span className="text-[#78A1BB]">Glacial Ice</span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Sheer granite north faces, crampon tracks across blue seracs, biting katabatic summit winds, thin high-altitude air, and the eternal silence of alpine glaciers.
          </p>
        </header>

        {/* Alpine Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "4,478 M", label: "Peak Elevation", sub: "Matterhorn Horn" },
            { metric: "-18°C", label: "Summit Temp", sub: "Wind Chill: -32°C" },
            { metric: "58 KPA", label: "Barometric Pressure", sub: "Oxygen Sat: 62%" },
            { metric: "45 KTS", label: "Ridge Wind Speed", sub: "Northwest Gale" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#1F2937] border border-slate-700 space-y-1">
              <span className="text-[10px] text-[#78A1BB] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Alpine Climbing Pillars */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              route: "HÖRNLI RIDGE",
              diff: "Grade AD / III+",
              desc: "Classic exposed crest ascending shattered gneiss buttresses towards the shoulder snowfield.",
            },
            {
              route: "NORTH FACE DIRECT",
              diff: "Grade ED2 / 1,100M Ice",
              desc: "Near-vertical mixed ice and rock wall swept by powder avalanches, requiring precise ice axe technique.",
            },
            {
              route: "ZMUTT RIDGE ARÊTE",
              diff: "Grade D / Isolated",
              desc: "Remote knife-edge corniced snow ridge buffeted by high winds between the Swiss and Italian borders.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#1F2937] border border-slate-700 space-y-2">
              <span className="text-[10px] text-[#78A1BB] font-bold uppercase">{card.diff}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.route}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>ALPINISM CODE OF ETHICS: LEAVE NO TRACE</span>
          <span>ALPINE RESCUE FREQUENCY: 161.300 MHZ</span>
        </footer>
      </div>
    </div>
  );
};
