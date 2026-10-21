"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Activity, Zap, Compass, Shield } from "lucide-react";

export const AthleisureWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#121316] text-[#F4F4F5] font-mono selection:bg-[#CCFF00] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#CCFF00] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(204,255,0,0.6)]"
        >
          ← APPOSITORY // TECHNICAL-ATHLEISURE
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-neutral-700 rounded-3xl bg-[#1C1E24] p-8 sm:p-14 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#CCFF00] uppercase tracking-[0.3em] font-bold border-b border-neutral-700 pb-3">
            <span>PERFORMANCE TEXTILE LAB // 4-WAY COMPRESSION WEAVE</span>
            <span className="text-white">REFLECTIVE: 3M SCOTCHLITE 500-CANDELA</span>
          </div>

          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
            Bonded Seam &amp;<br /><span className="text-[#CCFF00]">Thermal Weave</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans">
            Ultrasonic welded chafe-free seams, zoned micro-perforation breathability maps, Japanese ripstop nylon shells, and transition pieces engineered from track to city.
          </p>
        </header>

        {/* Technical Fabric Specs */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "68 GSM", label: "Shell Weight", sub: "Ultra-Light Ripstop" },
            { metric: "4-WAY", label: "Elastane Stretch", sub: "Freedom of Movement" },
            { metric: "0 SEAMS", label: "Ultrasonic Bonded", sub: "Zero Friction Chafing" },
            { metric: "DWR C0", label: "Water Repellent", sub: "PFC-Free Eco Coating" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#1C1E24] border border-neutral-700 space-y-1">
              <span className="text-[10px] text-[#CCFF00] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-neutral-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Athleisure Product Features */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Laser-Perforated Ventilation",
              desc: "Thermal heat-mapping data determining micro-hole density along the spinal column and underarms for passive cooling.",
            },
            {
              title: "Integrated Bounce-Proof Pockets",
              desc: "Compression liner pockets with silicone grip strips securing smartphones and gels firmly against the thigh during marathons.",
            },
            {
              title: "Merino Wool Hybrid Knit",
              desc: "Natural odor-resistant Australian Merino wool co-spun with durable polyester for all-day thermal regulation from gym to flight.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#1C1E24] border border-neutral-700 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-neutral-700 pt-6 flex flex-wrap justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold">
          <span>FIELD TESTED OVER 10,000 TRAINING KILOMETERS</span>
          <span>OEKO-TEX STANDARD 100 &amp; BLUESIGN CERTIFIED</span>
        </footer>
      </div>
    </div>
  );
};
