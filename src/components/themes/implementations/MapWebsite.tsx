"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Compass, MapPin, Navigation, Layers } from "lucide-react";

interface MapWebsiteProps {
  isStandalone?: boolean;
}

export const MapWebsite: React.FC<MapWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#18202C] text-[#E2E8F0] font-mono selection:bg-[#38BDF8] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black text-[#38BDF8] border border-[#38BDF8] text-xs font-bold uppercase tracking-wider hover:bg-[#38BDF8] hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // CARTOGRAPHY
        </a>
      )}

      {/* Geodetic Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#2B3B5220_1px,transparent_1px),linear-gradient(to_bottom,#2B3B5220_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <header className="p-8 rounded-2xl bg-[#111824] border border-[#2B3B52] shadow-2xl space-y-4">
          <div className="flex justify-between items-center text-xs text-[#38BDF8]">
            <span>GEODETIC WGS84 DATUM · EPSG:4326</span>
            <span>LAT: 45°26'12\"N · LON: 12°20'04\"E</span>
          </div>
          <h1 className="text-3xl sm:text-6xl font-black uppercase text-white tracking-tight">
            Hydrographic Nautical Chart
          </h1>
          <p className="text-xs sm:text-sm text-sky-200/80 max-w-xl leading-relaxed">
            Bathymetric sounding depth lines, navigational lighthouse beacons, and maritime archipelago waypoint routing.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 rounded-xl bg-[#111824] border border-[#2B3B52] space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase">SOUNDING DEPTH</span>
            <div className="text-2xl font-bold text-white">42 FATHOMS</div>
            <p className="text-xs text-slate-400">Low-tide reef clearance.</p>
          </div>
          <div className="p-5 rounded-xl bg-[#111824] border border-[#2B3B52] space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase">MAGNETIC VARIATION</span>
            <div className="text-2xl font-bold text-amber-400">2°15' W (2026)</div>
            <p className="text-xs text-slate-400">Annual increase 8' eastward.</p>
          </div>
          <div className="p-5 rounded-xl bg-[#111824] border border-[#2B3B52] space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase">BEACON INTERVAL</span>
            <div className="text-2xl font-bold text-emerald-400">FL (3) W 15S</div>
            <p className="text-xs text-slate-400">Sector light visible 18 nautical miles.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
