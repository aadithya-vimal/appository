"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, Sparkles, Moon, Sun, Wind } from "lucide-react";

export const AuroraBorealisTromsoWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#02050E] text-[#ECFDF5] font-sans selection:bg-[#4ADE80] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#4ADE80] to-[#C084FC] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#4ADE80]"
        >
          ← APPOSITORY // TROMSØ-KP8-AURORA
        </a>
      )}

      {/* Undulating auroral curtains */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-emerald-500/30 rounded-[36px] bg-gradient-to-b from-emerald-950/30 via-transparent to-transparent backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-[0_0_80px_rgba(74,222,128,0.15)] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#4ADE80] uppercase tracking-[0.3em] font-bold border-b border-emerald-900/40 pb-3">
            <span>TROMSØ ARCTIC OBSERVATORY 69°N // GEOMAGNETIC STORM KP-INDEX 8</span>
            <span className="text-purple-300">IONIZED OXYGEN &amp; NITROGEN CURTAINS</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Ionized Oxygen &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4ADE80] via-[#22D3EE] to-[#C084FC] font-extralight italic">Aurora Borealis</span>
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-xl leading-relaxed font-light">
            Solar wind electrons accelerated along magnetic field lines colliding with atmospheric oxygen atoms 100 kilometers above Norwegian fjords, setting the arctic night sky ablaze in undulating curtains of green fire.
          </p>
        </header>

        {/* Auroral Emission Spectrum */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              altitude: "100–150 KM // 557.7 NM",
              ion: "Atomic Oxygen (Green Glow)",
              desc: "The iconic, bright emerald curtains dancing across the lower ionosphere where atmospheric density is high.",
            },
            {
              altitude: "200–400 KM // 630.0 NM",
              ion: "High-Altitude Oxygen (Ruby Red)",
              desc: "A rare ethereal crimson crown floating at the very edge of space during intense coronal mass ejection impacts.",
            },
            {
              altitude: "< 100 KM // 391.4 NM",
              ion: "Molecular Nitrogen (Violet Fringes)",
              desc: "Fast-moving magenta and purple lower borders fluttering like silk drapery during explosive substorm breakups.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-emerald-950/20 border border-emerald-500/20 backdrop-blur-xl space-y-2 hover:border-[#4ADE80] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#4ADE80] uppercase tracking-wider block font-bold">
                {item.altitude}
              </span>
              <h3 className="text-base font-semibold text-white">{item.ion}</h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-emerald-900/40 pt-6 flex flex-wrap justify-between text-xs font-mono text-emerald-400/50 uppercase tracking-widest font-bold">
          <span>MAGNETOSPHERIC IONIZATION TELEMETRY // NOAA SPACE WEATHER PREDICTION</span>
          <span>THE DANCE OF SOLAR WINDS UPON THE POLES</span>
        </footer>
      </div>
    </div>
  );
};
