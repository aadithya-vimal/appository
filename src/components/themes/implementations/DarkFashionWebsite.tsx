"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Flame, Shield, Compass, Sparkles } from "lucide-react";

export const DarkFashionWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08080A] text-[#D8D8DC] font-mono selection:bg-[#4A0E17] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#4A0E17] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // CCP-DRIP-RUBBER
        </a>
      )}

      {/* Dark artisan leather patina */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-neutral-800 bg-[#101014] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#8B0000] uppercase tracking-[0.3em] font-black border-b border-neutral-800 pb-3">
            <span>CAROL CHRISTIAN POELL // OBJECT DYED CORDOVAN HORSE</span>
            <span className="text-neutral-500">VIENNA · DISSECTION PROTOCOL</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Drip Rubber &amp;<br /><span className="text-[#8B0000]">Object Dye</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
            Full-grain horse culatta boots dipped inverted into liquid white latex to create dripping rubber stalactite spikes, titanium joint prosthetics, and drum-dyed garment contortions.
          </p>
        </header>

        {/* Dark Artisan Leather Artifacts */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              spec: "CCP // DRIP SNEAKERS",
              material: "Kangaroo Leather & Dipped Latex",
              desc: "Sneakers dipped upside-down into liquid polyurethane rubber, forming hardened drip spikes on the soles that slowly wear down through use.",
            },
            {
              spec: "GUIDI 1896 // 788Z BOOT",
              material: "Full Grain Horse Leather",
              desc: "Tuscan vegetable-tanned cordovan tumble-dyed in boiling vats with heavy brass Excelsior back zippers patinated over 40 hours.",
            },
            {
              spec: "BORIS BIDJAN SABERI // J1",
              material: "Vinyl Coated Resinated Cotton",
              desc: "Hand-molded body-forming anatomical seam construction reinforced with sterling silver .925 signature detail hardware.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-[#121216] border border-neutral-800 space-y-2 hover:border-[#8B0000] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#8B0000] font-black uppercase block">
                {item.spec}
              </span>
              <h3 className="text-base font-black uppercase text-white">{item.material}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest font-bold">
          <span>THE PHILOSOPHY OF IRREVERSIBLE MATERIAL AGING</span>
          <span>NO TWO PIECES ARE IDENTICAL</span>
        </footer>
      </div>
    </div>
  );
};
