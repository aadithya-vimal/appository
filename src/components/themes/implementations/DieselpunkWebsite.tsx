"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Flame, Hammer, Radio, Compass } from "lucide-react";

export const DieselpunkWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#121417] text-[#DCE0E8] font-mono selection:bg-[#FACC15] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FACC15] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // DIESEL-DREADNOUGHT
        </a>
      )}

      {/* Riveted heavy steel armor plate */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-neutral-700 bg-[#1C1F26] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#FACC15] uppercase tracking-[0.3em] font-black border-b-2 border-neutral-700 pb-3">
            <span>ARMORED DREADNOUGHT DIVISION // TURBO-DIESEL V16 ENGINES</span>
            <span className="text-white">ARMOR: 120MM ROLLED HOMOGENEOUS STEEL</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Riveted Steel &amp;<br /><span className="text-[#FACC15]">Turbo-Diesel</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Four-stroke 2,400-horsepower twin-turbo diesel prime movers, 40mm anti-aircraft Bofors quad mountings, streamlined Art Deco locomotive cowlings, and roaring combat zeppelins.
          </p>
        </header>

        {/* Heavy War Machine Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "2,400 HP", label: "V16 Turbo Diesel", sub: "Displacement: 48 Liters" },
            { metric: "120 MM", label: "Front Glacis Plate", sub: "Sloped at 60 Degrees" },
            { metric: "450 KTS", label: "Propeller Airspeed", sub: "Supercharged Radial" },
            { metric: "12 GAUGES", label: "Cockpit Manometer", sub: "Oil, Manifold, Exhaust" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-none bg-[#1C1F26] border-2 border-neutral-700 space-y-1">
              <span className="text-[10px] text-[#FACC15] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Diesel-Age Mechanical Behemoths */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              mech: "LAND-CRUISER P-1000 RATTE",
              title: "Super-Heavy Armored Fortress",
              desc: "Twin 280mm naval gun turrets mounted onto a massive track-driven land chassis powered by submarine diesel engines.",
            },
            {
              mech: "STREAMLINED ART DECO TRAIN",
              title: "The Mercury Locomotive",
              desc: "Fluted stainless steel aerodynamic shroud bullet cowl cruising the Midwestern plains at 100 miles per hour.",
            },
            {
              mech: "ARMORED SKY DREADNOUGHT",
              title: "Zeppelin Flying Aircraft Carrier",
              desc: "Rigid duralumin framework housing four parasite fighter aircraft that hook onto a trapeze winch beneath the gondola.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#1C1F26] border border-neutral-700 space-y-2">
              <span className="text-[10px] text-[#FACC15] font-bold uppercase">{card.mech}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-neutral-700 pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>MILITARY-INDUSTRIAL PRODUCTION STANDARDS // 1944 WAR PROTOCOL</span>
          <span>HIGH-OCTANE FUEL COMPLIANT</span>
        </footer>
      </div>
    </div>
  );
};
