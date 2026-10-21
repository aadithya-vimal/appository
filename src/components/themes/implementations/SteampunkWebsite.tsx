"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Gauge, Cog, Flame, Compass } from "lucide-react";

export const SteampunkWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#18110D] text-[#E8DEC8] font-serif selection:bg-[#B87333] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#D4AF37] text-black text-[10px] font-sans uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.6)] border border-black"
        >
          ← APPOSITORY // CLOCKWORK-AERODROME
        </a>
      )}

      {/* Victorian brass & rivet boiler casing */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#D4AF37] rounded-none bg-[#241A14] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#D4AF37] uppercase tracking-[0.3em] font-bold border-b border-[#D4AF37]/40 pb-3">
            <span>ROYAL AERONAUTICAL SOCIETY // STEAM LOCOMOTION DIVISION</span>
            <span className="text-[#B87333]">BOILER PRESSURE: 185 PSI (OPTIMAL)</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Brass Cogs &amp;<br /><span className="text-[#D4AF37]">Steam Boilers</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed font-sans font-light">
            Interlocking hand-cut brass escapement gears, high-pressure Cornish steam boilers, vacuum triode glow tubes, and Jules Verne transatlantic dirigibles.
          </p>
        </header>

        {/* Pneumatic Machine Gauges */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "185 PSI", label: "Steam Pressure", sub: "Safety Valve Pop: 220" },
            { metric: "480 RPM", label: "Flywheel Cadence", sub: "Corliss Steam Engine" },
            { metric: "4.2 BAR", label: "Pneumatic Tube", sub: "Telegraph Capsule Feed" },
            { metric: "650°F", label: "Firebox Anthracite", sub: "Welsh Coal Fired" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#201611] border-2 border-[#B87333] space-y-1 text-center">
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Clockwork Inventions */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              invention: "BABBAGE DIFFERENCE ENGINE",
              specs: "25,000 Precision Brass Cogs",
              desc: "Mechanical polynomial calculating mechanism driven by an overhead hand-crank to tabulate astronomical navigation ephemerides.",
            },
            {
              invention: "NAUTILUS DIVING SUIT",
              specs: "Riveted Copper Helmet & Lead Boots",
              desc: "Autonomous submarine exploring gear fitted with dual-cylinder pressurized air reservoirs and thick bullseye mica observation lenses.",
            },
            {
              invention: "AETHERSHIP GYROSCOPE",
              specs: "Gimbal-Mounted Phosphor Bronze",
              desc: "Inertial navigation instrument maintaining true celestial north during long flights across cloud-covered Himalayan mountain passes.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#201611] border border-[#D4AF37]/30 space-y-2 hover:border-[#D4AF37] transition-colors">
              <span className="text-[10px] font-mono text-[#B87333] font-bold uppercase block">
                {card.specs}
              </span>
              <h3 className="text-base font-bold uppercase text-white">{card.invention}</h3>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4AF37]/30 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold">
          <span>PATENT SPECIFICATION FILED AT CHANCERY LANE LONDON · 1888</span>
          <span>MAY YOUR GEARS TURN IN PERPETUAL SYNCHRONICITY</span>
        </footer>
      </div>
    </div>
  );
};
