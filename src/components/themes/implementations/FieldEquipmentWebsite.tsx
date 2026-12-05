"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { BatteryCharging, Compass, Radio, MapPin, Shield } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const FieldEquipmentWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [rtkFixed, setRtkFixed] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#181A16] text-[#E0E6D8] font-mono selection:bg-[#FFA000] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="field-equipment" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Rubberized Bezel Housing */}
        <div className="border-4 border-[#FFA000] rounded-3xl bg-[#242720] p-6 sm:p-8 space-y-6 shadow-[10px_10px_0px_#000]">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b-2 border-[#FFA000]/40 pb-4">
            <span className="text-xs font-black uppercase tracking-wider text-[#FFA000] flex items-center gap-2">
              <Shield className="w-4 h-4" /> TRIMBLE R12i GNSS ROVER // IP68 SUBMERSIBLE
            </span>
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-300">
                RTK FIX: 12MM H / 18MM V
              </span>
              <span className="text-amber-400">BATTERY: 88% (-14°C AMBIENT)</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Field Geospatial Terminal
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 max-w-xl leading-relaxed">
            Multi-constellation GNSS survey controller (GPS, GLONASS, Galileo, BeiDou), inertial tilt compensation up to 60°, and high-contrast sunlight transflective display.
          </p>

          {/* Survey Point Acquisition Grid */}
          <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
            {[
              { label: "POINT ID", val: "BM-1048", sub: "Benchmark Monument" },
              { label: "NORTHING", val: "5,482,912.441 M", sub: "UTM Zone 32N" },
              { label: "EASTING", val: "482,109.814 M", sub: "WGS84 Datum" },
              { label: "ELEVATION", val: "1,248.602 M", sub: "Orthometric Height" },
            ].map((cell, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#1A1D17] border-2 border-slate-700 space-y-1">
                <span className="text-[10px] text-amber-400 font-black">{cell.label}</span>
                <div className="text-base sm:text-lg font-black text-white">{cell.val}</div>
                <div className="text-[10px] text-neutral-400">{cell.sub}</div>
              </div>
            ))}
          </div>

          {/* Satellite tracking & receiver metrics */}
          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"} pt-2`}>
            {[
              {
                title: "Inertial IMU Tilt Sensor",
                spec: "6-DOF Accelerometer",
                desc: "Real-time pole tip position calculation without bubble leveling; magnetic immunity near steel rebar.",
              },
              {
                title: "UHF Radio Link",
                spec: "450 MHz TrimTalk",
                desc: "Differential correction stream received from base station repeater at 8.4 km baseline distance.",
              },
              {
                title: "Environmental Rating",
                spec: "MIL-STD-810H Drop 2M",
                desc: "Dry nitrogen pressurized enclosure preventing internal lens fogging across rapid thermal shock.",
              },
            ].map((card, i) => (
              <div key={i} className="p-5 rounded-xl bg-[#1A1D17] border border-slate-700 space-y-2">
                <span className="text-[10px] text-[#FFA000] font-bold uppercase">{card.spec}</span>
                <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="field-equipment" />
    </div>
  );
};
