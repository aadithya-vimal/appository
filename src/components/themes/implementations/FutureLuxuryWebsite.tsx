"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Crown, Compass, Orbit } from "lucide-react";

export const FutureLuxuryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08070B] text-[#F3EFEA] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(212,175,55,0.4)]"
        >
          ← APPOSITORY // ORBIT-LUX
        </a>
      )}

      {/* Subtle starlight champagne glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="text-center space-y-6 border-b border-[#D4AF37]/30 pb-12">
          <div className="w-12 h-12 mx-auto rounded-full border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] mb-2 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <Crown className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-sans uppercase tracking-[0.6em] text-[#D4AF37] block font-bold">
            VON BRAUN PRIVATE ORBITAL RESIDENCES // 650 KM APOGEE
          </span>
          <h1 className="text-6xl sm:text-9xl font-light italic tracking-tight text-white leading-none">
            Orbital Palais
          </h1>
          <p className="text-xs font-sans text-neutral-400 uppercase tracking-[0.3em] max-w-md mx-auto leading-relaxed">
            Private Rotating Gravity Suites · Zero-G Tasting Salons · Earth Dawn Panoramas
          </p>
        </header>

        <div className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "The Aurora Penthouse",
              sub: "Rotating 0.8G Ring",
              desc: "Curved 14-meter panoramic quartz crystal windows framing the green ribbons of the polar aurora borealis.",
            },
            {
              title: "Zero-G Sommelier Vault",
              sub: "Dom Pérignon Étoile",
              desc: "Champagne aged in vacuum microgravity, creating delicate spherical bubbles uncompressed by terrestrial atmospheric pressure.",
            },
            {
              title: "Private Orbital Shuttle",
              sub: "Sovereign Ramp Clearance",
              desc: "Dedicated Mach 12 sub-orbital trans-atmospheric VIP shuttle with private departure lounges in Dubai and Geneva.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-[#120F17] border border-[#D4AF37]/30 space-y-3 shadow-xl"
            >
              <span className="text-[10px] font-sans uppercase tracking-widest text-[#D4AF37] block font-bold">
                {item.sub}
              </span>
              <h3 className="text-2xl font-light italic text-white">{item.title}</h3>
              <p className="text-xs font-sans text-neutral-400 leading-relaxed pt-1">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-[#D4AF37]/30 pt-8 flex flex-wrap justify-between items-center text-xs font-sans text-[#D4AF37] uppercase tracking-widest">
          <span>By Invitation &amp; Sovereign Sovereign Bailment Only</span>
          <span>16 Sunrises &amp; Sunsets Every 24 Hours</span>
        </footer>
      </div>
    </div>
  );
};
