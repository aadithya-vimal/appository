"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shield, Crosshair, Radio, MapPin, Eye } from "lucide-react";

export const MilitaryUtilityWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [nvgMode, setNvgMode] = useState(false);

  return (
    <div
      className={`relative min-h-screen w-full font-mono overflow-x-hidden text-left p-4 sm:p-10 transition-colors duration-300 ${
        nvgMode
          ? "bg-[#020D04] text-[#76FF03] selection:bg-[#76FF03] selection:text-black"
          : "bg-[#181D17] text-[#D0D9CE] selection:bg-[#8BC34A] selection:text-black"
      }`}
    >
      {isStandalone && (
        <a
          href="/"
          className={`fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded text-[10px] uppercase tracking-[0.2em] font-black transition-all shadow-md ${
            nvgMode ? "bg-[#76FF03] text-black hover:bg-white" : "bg-[#8BC34A] text-black hover:bg-white"
          }`}
        >
          ← APPOSITORY // TACTICAL-MIL
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header
          className={`border-2 p-6 sm:p-8 space-y-4 shadow-2xl ${
            nvgMode ? "border-[#76FF03]/40 bg-[#041607]" : "border-[#3D473A] bg-[#222920]"
          }`}
        >
          <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-3 border-current/20">
            <span className="text-[10px] uppercase tracking-widest font-black flex items-center gap-1.5">
              <Crosshair className="w-3.5 h-3.5" /> NATO STANAG 4586 // BATTALION TACTICAL NET
            </span>
            <button
              onClick={() => setNvgMode(!nvgMode)}
              className={`px-3 py-1 text-xs font-black uppercase rounded flex items-center gap-1.5 border transition-all ${
                nvgMode
                  ? "bg-[#76FF03] text-black border-[#76FF03]"
                  : "bg-[#2D362A] text-white border-[#4D5A4A] hover:border-[#8BC34A]"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              NVG OVERLAY: {nvgMode ? "ACTIVE (GREEN)" : "STBY"}
            </button>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Field Tactical Unit
          </h1>

          <p className="text-xs sm:text-sm max-w-xl leading-relaxed opacity-80">
            Encrypted UHF SINCGARS frequency-hopping transceiver, Blue Force Tracker telemetry, ballistic atmospheric correction, and mil-spec C4ISR interface.
          </p>
        </header>

        {/* Tactical Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "MGRS GRID", val: "32U MD 8421 9104", sub: "Alt: 412m AMSL" },
            { label: "NET FREQ", val: "248.850 MHZ", sub: "Cipher: Type 1 COMSEC" },
            { label: "BATTERY LIFE", val: "18.4 HRS", sub: "BB-2590/U Li-Ion" },
            { label: "TARGET AZIMUTH", val: "048° MILS: 0853", sub: "Range: 1,420m" },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-4 border space-y-1 ${
                nvgMode ? "bg-[#041607] border-[#76FF03]/30" : "bg-[#222920] border-[#3D473A]"
              }`}
            >
              <span className="text-[10px] uppercase tracking-wider block font-black opacity-70">
                {item.label}
              </span>
              <div className="text-lg font-black text-white">{item.val}</div>
              <div className="text-[10px] opacity-70">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Operational doctrines */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Hardened COTS Enclosure",
              desc: "Milled aerospace 7075-T6 aluminum chassis submersible to 20m depth; MIL-STD-810H shock and vibration rated.",
            },
            {
              title: "Zero-Emission Beacon",
              desc: "Passive low-probability-of-intercept (LPI) directional antenna link preventing RF direction-finding triangulation.",
            },
            {
              title: "Autonomous Failover",
              desc: "Inertial dead-reckoning navigation operating with micro-electromechanical IMU when GNSS constellations are jammed.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className={`p-6 border space-y-2 ${
                nvgMode ? "bg-[#041607] border-[#76FF03]/20" : "bg-[#1E241D] border-[#384235]"
              }`}
            >
              <h3 className="text-base font-bold uppercase">{card.title}</h3>
              <p className="text-xs leading-relaxed opacity-80">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-current/20 pt-4 flex flex-wrap justify-between text-xs opacity-60 uppercase tracking-widest">
          <span>CLASSIFICATION: NATO SECRET REL TO USA, GBR, FRA</span>
          <span>DISPOSAL: DESTRUCTION PROTOCOL AUTHORIZED</span>
        </footer>
      </div>
    </div>
  );
};
