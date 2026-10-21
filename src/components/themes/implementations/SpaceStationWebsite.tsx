"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Orbit, Compass, Radio, Wind, Sun } from "lucide-react";

export const SpaceStationWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#05070B] text-[#DCE4EE] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#38BDF8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // ORBITAL-HAB
        </a>
      )}

      {/* Earth limb curve glow in bottom corner */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[300px] rounded-t-full bg-gradient-to-t from-sky-600/20 to-transparent blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <header className="border border-slate-700 rounded-3xl bg-[#0D1322]/80 p-8 space-y-4 shadow-2xl backdrop-blur-md">
          <div className="flex justify-between items-center text-[10px] text-sky-400 uppercase tracking-widest font-black border-b border-slate-700 pb-3">
            <span>ORBITAL STATION AXIOM-1 // LOW EARTH ORBIT (LEO)</span>
            <span>ALTITUDE: 418 KM · INCLINATION: 51.6°</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Space Station Habitat
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            ECLSS environmental closed-loop life support, automated robotic Canadarm3 grapples, international docking adapters, and dual-axis solar array sun-tracking gimbals.
          </p>
        </header>

        {/* Station Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "92.6 MIN", label: "Orbital Period", sub: "15.5 Sunrises / Day" },
            { metric: "101.3 KPA", label: "Cabin Pressure", sub: "Sea Level Atmosphere" },
            { metric: "98% WATER", label: "Urine Recovery System", sub: "Closed-Loop Distillation" },
            { metric: "120 KW", label: "Solar Array Power", sub: "8 Wing Photovoltaics" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0D1322] border border-slate-700 space-y-1">
              <span className="text-[10px] text-sky-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Modular station nodes */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              module: "NODE 2 // HARMONY",
              title: "International Docking",
              desc: "IDA-2 and IDA-3 adapters with laser rangefinders for autonomous commercial crew and cargo capsule soft capture.",
            },
            {
              module: "LABORATORY // DESTINY",
              title: "Microgravity Science",
              desc: "24 standard payload racks conducting protein crystal growth, cold atom physics, and human bone density atrophy research.",
            },
            {
              module: "CUPOLA OBSERVATION",
              title: "Earth Nadir Window",
              desc: "Seven-window observation dome with fused silica panes providing 360-degree direct visual telemetry of planet Earth.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0D1322] border border-slate-700 space-y-2">
              <span className="text-[10px] text-sky-400 font-bold uppercase">{card.module}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>EXPEDITION CREW: 7 ASTRONAUTS ONBOARD</span>
          <span>NEXT GROUND PASS: WHITE SANDS COMPLEX (WSC) IN 8M</span>
        </footer>
      </div>
    </div>
  );
};
