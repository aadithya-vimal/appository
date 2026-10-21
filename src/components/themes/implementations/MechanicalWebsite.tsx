"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Disc, RotateCcw, Clock, Sparkles } from "lucide-react";

export const MechanicalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [woundHours, setWoundHours] = useState(64);

  return (
    <div className="relative min-h-screen w-full bg-[#0D0F13] text-[#DCE2EA] font-mono selection:bg-[#1E40AF] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#1E40AF] text-white text-[10px] uppercase tracking-[0.25em] font-bold hover:bg-blue-600 transition-all shadow-md"
        >
          ← APPOSITORY // HOROLOGY
        </a>
      )}

      {/* Mechanical circular gear lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(30,64,175,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border-b border-slate-800 pb-8 space-y-4">
          <div className="flex justify-between items-center text-[10px] text-blue-400 uppercase tracking-widest font-bold">
            <span>MANUFACTURE D'HORLOGERIE // CALIBRE 9400-TM</span>
            <span>28,800 VPH (4 HZ) · 38 JEWELS</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-bold tracking-tight text-white uppercase">
            Mechanical Calibre
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Free-sprung variable inertia balance with Breguet overcoil hairspring, single-axis 60-second tourbillon cage in titanium, and manual hand-chamfered bridge anglage.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs text-slate-300 font-bold uppercase">
              POWER RESERVE: {woundHours} / 72 HOURS
            </span>
            <button
              onClick={() => setWoundHours(72)}
              className="px-3 py-1 bg-slate-800 border border-slate-600 rounded text-xs text-white hover:bg-slate-700 transition-colors uppercase font-bold"
            >
              WIND CROWN
            </button>
          </div>
        </header>

        {/* Movement Specifications */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "Tourbillon Weight", val: "0.29 G", sub: "Grade 5 Titanium Cage" },
            { label: "Oscillation Rate", val: "4.0 Hz", sub: "28,800 Beats Per Hour" },
            { label: "Jewel Count", val: "38 Rubies", sub: "Synthetic Corundum" },
            { label: "Daily Rate Isochronism", val: "±1.5 s/d", sub: "COSC Chronometer Cert" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-xl bg-[#13161C] border border-slate-800 space-y-1">
              <span className="text-[10px] text-blue-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-bold text-white">{item.val}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Finishing crafts */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Côtes de Genève Striping",
              desc: "Parallel linear decorative wave polishing applied to German silver bridges with fine boxwood laps.",
            },
            {
              title: "Blued Screws (Flambage)",
              desc: "Polished carbon steel screws heat-treated by eye over brass shaving bed to precise 290°C royal cornflower hue.",
            },
            {
              title: "Black Polish (Poli Noir)",
              desc: "Tourbillon steel bridge rubbed on zinc plate with diamond paste until surface reflects pitch black or mirror white.",
            },
          ].map((c, i) => (
            <div key={i} className="p-6 rounded-xl bg-[#13161C] border border-slate-800 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{c.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest">
          <span>Poinçon de Genève Certified</span>
          <span>Individual Serial: No. 14 / 25</span>
        </footer>
      </div>
    </div>
  );
};
