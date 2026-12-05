"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Clock, Watch, Zap } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AnalogDigitalWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#121418] text-[#E0E6ED] font-mono selection:bg-[#E11D48] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="analog-digital" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Watch Bezel Frame */}
        <div className="border-4 border-[#2D333B] rounded-3xl bg-[#1C2128] p-8 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs text-[#E11D48] font-black border-b border-slate-700 pb-3 uppercase tracking-widest">
            <span>SEIKO HYBRID CHRONOGRAPH // CALIBRE H023</span>
            <span className="text-neutral-400">QUARTZ 32,768 HZ</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Analog-Digital
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Co-axial physical analog stepper motor hands positioned directly over an illuminated inverted 7-segment liquid crystal dot matrix chronometer display.
          </p>

          {/* LCD Digital Display Segment */}
          <div className="bg-[#A4B596] text-[#1A2616] p-6 rounded-2xl border-4 border-black font-black text-center space-y-2 shadow-inner">
            <div className="text-[10px] uppercase tracking-widest flex justify-between">
              <span>ALARM ON</span>
              <span>24H MODE</span>
              <span>CHRONO READY</span>
            </div>
            <div className="text-4xl sm:text-7xl font-black tracking-widest drop-shadow-sm">
              10:36<span className="text-2xl sm:text-4xl">:42</span>
            </div>
            <div className="text-xs tracking-wider">
              SUNDAY · AUG 30 · 2026
            </div>
          </div>

          {/* Dual Mechanism Specs */}
          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
            <div className="p-5 rounded-xl bg-[#151921] border border-slate-700 space-y-1">
              <span className="text-[10px] text-[#E11D48] font-bold uppercase block">
                ANALOG SUBSYSTEM
              </span>
              <div className="text-base font-bold text-white">Bipolar Lavet Stepper Motor</div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                High-torque gear train driving luminous hour, minute, and sub-dial UTC time zone needles.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#151921] border border-slate-700 space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold uppercase block">
                DIGITAL SUBSYSTEM
              </span>
              <div className="text-base font-bold text-white">1/1000th Sec Chronograph</div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Multiplexed twisted nematic (TN) LCD with EL electro-luminescent cyan backlight.
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="analog-digital" footerNote={"WATER RESISTANT: 200 METERS BATTERY LIFE: 3 YEARS SILVER-OXIDE SR927W"} />
    </div>
  );
};
