"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass, Shield } from "lucide-react";

export const ChromeMirrorWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0B0F19] text-[#E2E8F0] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-gradient-to-r from-[#E2E8F0] via-white to-[#94A3B8] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#38BDF8] transition-all shadow-[0_0_20px_rgba(255,255,255,0.8)]"
        >
          ← APPOSITORY // TRIPLE-PLATED-CHROME
        </a>
      )}

      {/* Mirror chrome gradient reflection */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-slate-300 rounded-3xl bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#020617] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(56,189,248,0.2)] relative">
          <div className="flex justify-between items-center text-xs text-[#38BDF8] uppercase tracking-[0.3em] font-black border-b border-slate-700 pb-3">
            <span>DETROIT 1959 // TRIPLE-PLATED COPPER-NICKEL-CHROMIUM</span>
            <span className="text-white">SPECULAR REFLECTANCE: 99.4%</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-[#CBD5E1] to-[#38BDF8] leading-none">
            Mirror Chrome &amp;<br />Tailfin Wings
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-sans font-light">
            Ten-gauge steel dipped successively into acid copper, semi-bright nickel, and hexavalent chromium baths to form a mirror finish reflecting blue desert skies and neon diner signs.
          </p>
        </header>

        {/* Electroplating Layer Thickness */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { layer: "COPPER STRIKE", thick: "15 Microns", role: "Fills substrate steel pores" },
            { layer: "SEMI-BRIGHT NICKEL", thick: "25 Microns", role: "Corrosion resistance barrier" },
            { layer: "BRIGHT NICKEL", thick: "10 Microns", role: "Optical mirror leveler" },
            { layer: "HEXAVALENT CHROMIUM", thick: "0.5 Microns", role: "Hardness & tarnish defense" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0F172A] border border-slate-700 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">
                {item.layer}
              </span>
              <div className="text-xl sm:text-2xl font-black text-white">{item.thick}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.role}</div>
            </div>
          ))}
        </div>

        {/* Chrome Automotive Icons */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              icon: "1959 CADILLAC ELDORADO",
              spec: "Twin Bullet Taillights & 42-Inch Fins",
              desc: "Massive wraparound front bumper grille cast in die-cast zinc and polished to blinding mirror perfection.",
            },
            {
              icon: "HARLEY KNUCKLEHEAD EXHAUST",
              spec: "Dual Swept Fishtail Pipes",
              desc: "Seamless mandrel-bent exhaust tubing electroplated to withstand 900-degree cylinder exhaust gases.",
            },
            {
              icon: "AIRSTREAM BAMBI TRAILER",
              spec: "Hand-Polished Alclad Aluminum",
              desc: "Riveted aircraft fuselage hand-buffed with compounding rouge until the entire desert reflects across its shell.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0F172A] border border-slate-700 space-y-2">
              <span className="text-[10px] text-[#38BDF8] font-bold uppercase">{card.spec}</span>
              <h3 className="text-base font-bold text-white uppercase">{card.icon}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-700 pt-6 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>ELECTROCHEMICAL SURFACE FINISHING STANDARD ASTM B456</span>
          <span>PASSED 96-HOUR CASS SALT SPRAY CORROSION CHAMBER</span>
        </footer>
      </div>
    </div>
  );
};
