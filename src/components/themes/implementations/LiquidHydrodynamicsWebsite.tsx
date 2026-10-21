"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Droplets, Sparkles, Compass, Waves } from "lucide-react";

export const LiquidHydrodynamicsWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#030A14] text-[#E0F2FE] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#38BDF8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#38BDF8]"
        >
          ← APPOSITORY // EDGERTON-MILK-DROP
        </a>
      )}

      {/* High-speed liquid splash container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#38BDF8] rounded-3xl bg-[#081528] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(56,189,248,0.25)] relative">
          <div className="flex justify-between items-center text-xs text-[#38BDF8] uppercase tracking-[0.3em] font-black border-b border-blue-950 pb-3">
            <span>HAROLD EDGERTON // MIT HIGH-SPEED STROBE PHOTOGRAPHY · 1/1,000,000 SEC</span>
            <span className="text-white">SURFACE TENSION: 72.8 MN/M</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-[#38BDF8] to-[#0284C7] drop-shadow-[0_0_30px_rgba(56,189,248,0.5)] leading-none">
            Coronet Splash &amp;<br />Worthington Jet
          </h1>

          <p className="text-xs sm:text-sm text-blue-200/80 max-w-xl leading-relaxed font-sans font-light">
            A single falling droplet striking a thin liquid film, erupting into a symmetrical crown rimmed with miniature pearl spheres, followed by a vertical Worthington liquid pillar climbing skyward.
          </p>
        </header>

        {/* Hydrodynamic Splash Telemetry */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "1/100,000 S", label: "Strobe Duration", sub: "Xenon Flash Tube Pulse" },
            { metric: "WEBER = 45", label: "Weber Number", sub: "Inertia vs Surface Tension" },
            { metric: "RAYLEIGH", label: "Jet Instability", sub: "Capillary Pinch-Off" },
            { metric: "24 SPIRES", label: "Coronet Teeth", sub: "Azimuthal Wave Spikes" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#091D38] border border-blue-900/60 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-blue-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Fluid Splash Stages */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              stage: "STAGE 01 // CRATER EXPANSION",
              desc: "Kinetic energy pushing a circular rim outward against surface tension, forming an elevated vertical crown wall.",
            },
            {
              stage: "STAGE 02 // PINCH-OFF DROPLETS",
              desc: "Rayleigh-Plateau instability causing the upper rim of the crown to bead into 24 distinct satellite spheres.",
            },
            {
              stage: "STAGE 03 // CENTRAL JET REBOUND",
              desc: "The collapsing crater floor forcing liquid inward and violently upward into a vertical spire topped with a single droplet.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#091D38] border border-blue-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.stage}</h3>
              <p className="text-xs text-blue-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-blue-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-blue-400/50 uppercase tracking-widest font-bold">
          <span>MIT STANES EXPERIMENTAL STROBE PHOTOGRAPHY LABORATORY</span>
          <span>SEEING THE UNSEEN SPLENDOR OF EVERYDAY FLUID MOTION</span>
        </footer>
      </div>
    </div>
  );
};
