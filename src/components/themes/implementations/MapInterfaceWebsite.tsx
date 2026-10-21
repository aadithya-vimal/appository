"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Layers, MapPin, Navigation, Compass, ZoomIn, ZoomOut } from "lucide-react";

interface MapInterfaceWebsiteProps {
  isStandalone?: boolean;
}

export const MapInterfaceWebsite: React.FC<MapInterfaceWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [zoom, setZoom] = useState(14);
  const [layer, setLayer] = useState<"vector" | "satellite" | "terrain">("vector");

  return (
    <div className="relative min-h-screen w-full bg-[#181D26] text-[#E2E8F0] font-sans selection:bg-[#0EA5E9] selection:text-white overflow-x-hidden text-left p-4 sm:p-8">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md text-[#38BDF8] border border-slate-700 text-xs font-mono font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // GIS-VIEWER
        </a>
      )}

      <div className="max-w-5xl mx-auto space-y-6">
        <header className="p-6 rounded-2xl bg-[#0F131A] border border-slate-700 shadow-xl flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest block">
              GEOSPATIAL VECTOR MAP VIEWER · EPSG:3857 WEB MERCATOR
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Spatial Tile Coordinate Matrix
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {(["vector", "satellite", "terrain"] as const).map(l => (
              <button
                key={l}
                onClick={() => setLayer(l)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase font-mono transition-colors ${
                  layer === l ? "bg-sky-500 text-black" : "bg-slate-800 text-slate-300"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </header>

        {/* Map Viewport Area */}
        <div className="p-6 rounded-3xl bg-[#0F131A] border border-slate-700 shadow-2xl relative overflow-hidden space-y-4 min-h-[280px]">
          {/* Spatial Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#33415530_1px,transparent_1px),linear-gradient(to_bottom,#33415530_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

          <div className="relative z-10 flex justify-between items-start">
            <div className="p-3 bg-black/70 backdrop-blur-md rounded-xl border border-slate-700 text-xs font-mono space-y-1">
              <div className="text-sky-400 font-bold">BOUNDING BOX: [37.7749° N, 122.4194° W]</div>
              <div className="text-slate-400">ZOOM LEVEL: {zoom} · TILE: z14/x2624/y6331.mvt</div>
            </div>

            <div className="flex flex-col gap-1 bg-black/70 backdrop-blur-md p-1.5 rounded-xl border border-slate-700">
              <button onClick={() => setZoom(prev => Math.min(prev + 1, 20))} className="p-2 hover:bg-slate-800 rounded text-white">
                <ZoomIn className="w-4 h-4" />
              </button>
              <button onClick={() => setZoom(prev => Math.max(prev - 1, 2))} className="p-2 hover:bg-slate-800 rounded text-white">
                <ZoomOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
