"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { AlertTriangle, ShieldCheck, Activity, Radio } from "lucide-react";

export const ControlRoomWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#080E18] text-[#CFDEEE] font-mono selection:bg-[#FFB703] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FFB703] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // CONTROL-ROOM
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border-2 border-slate-700 bg-[#0E1726] p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-slate-700 pb-3">
            <span className="text-[10px] uppercase tracking-widest text-[#FFB703] font-bold">
              REACTOR OVERSIGHT COMMAND // UNIT 2 PRIMARY LOOP
            </span>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              SCRAM INTERLOCKS ARMED · NORMAL
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Main Control Room
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Annunciator light tiles, primary reactor vessel neutron flux density, steam generator feedwater enthalpy, and containment negative pressure differential.
          </p>
        </header>

        {/* Annunciator Tile Grid */}
        <div className={`grid gap-2 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { label: "PRI COOLANT PUMP A", ok: true },
            { label: "FEEDWATER FLOW BAL", ok: true },
            { label: "CORE DELTA-T HIGH", ok: false },
            { label: "DIESEL GEN STANDBY", ok: true },
            { label: "CONTAINMENT ISOL", ok: true },
            { label: "BORON RECYCLE SYS", ok: true },
            { label: "PRESSURIZER RELIEF", ok: true },
            { label: "SEISMIC TRIP ACCEL", ok: true },
          ].map((tile, i) => (
            <div
              key={i}
              className={`p-3 rounded border text-center font-black text-[10px] uppercase tracking-wider transition-colors ${
                tile.ok
                  ? "bg-[#091C14] border-emerald-700/60 text-emerald-300"
                  : "bg-[#281504] border-amber-500 text-amber-300 animate-pulse"
              }`}
            >
              {tile.label}
            </div>
          ))}
        </div>

        {/* Big critical instruments */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Thermal Power Output",
              val: "2,840 MWth",
              sub: "98.4% Licensed Full Power",
              color: "text-white",
            },
            {
              title: "Pressurizer Pressure",
              val: "15.51 MPa",
              sub: "Target: 15.50 MPa ±0.15",
              color: "text-[#FFB703]",
            },
            {
              title: "Control Rod Height",
              val: "Step 218 / 228",
              sub: "Bank D Regulating Position",
              color: "text-emerald-400",
            },
          ].map((gauge, i) => (
            <div key={i} className="p-6 bg-[#0E1726] border border-slate-700 space-y-2">
              <span className="text-[10px] uppercase text-slate-400 font-bold block">
                {gauge.title}
              </span>
              <div className={`text-3xl font-black ${gauge.color}`}>{gauge.val}</div>
              <p className="text-xs text-slate-400 leading-relaxed">{gauge.sub}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest">
          <span>SHIFT SUPERVISOR: LICENSED SRO ON DECK</span>
          <span>CHRONO TIMECODE: UTC 04:58:20</span>
        </footer>
      </div>
    </div>
  );
};
