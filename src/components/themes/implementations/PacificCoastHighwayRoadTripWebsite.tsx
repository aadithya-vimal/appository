'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Car, MapPin, Fuel, Radio, Sunset, Camera, Sparkles, Navigation } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RoadTripWaypoint {
  mileMarker: number;
  name: string;
  region: string;
  stopType: string;
  description: string;
}

const WAYPOINTS: RoadTripWaypoint[] = [
  { mileMarker: 0, name: 'San Francisco (Golden Gate Overlook)', region: 'Northern Terminus', stopType: 'Scenic Vista', description: 'Early morning fog rolling through the red towers of the Golden Gate bridge.' },
  { mileMarker: 124, name: 'Monterey Bay & 17-Mile Drive', region: 'Central Coast', stopType: 'Coastal Drive', description: 'Lone Cypress standing atop granite headlands above crashing Pacific swells.' },
  { mileMarker: 198, name: 'Big Sur & Bixby Creek Bridge', region: 'Big Sur Wilderness', stopType: 'Iconic Landmark', description: 'Single-span concrete arch bridge perched 260 feet above the crashing turquoise waves.' },
  { mileMarker: 342, name: 'Santa Barbara Mission & Palms', region: 'American Riviera', stopType: 'Historic Stop', description: 'Spanish Colonial Revival architecture, terracotta rooftops, and coastal sea breezes.' },
];

export const PacificCoastHighwayRoadTripWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedWaypoint, setSelectedWaypoint] = useState<RoadTripWaypoint>(WAYPOINTS[2]);

  return (
    <div className="relative min-h-screen bg-[#0f131a] text-slate-100 font-sans selection:bg-amber-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="road-trip" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#161c26]/95 backdrop-blur border-b border-amber-900/30 px-6 py-3.5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-950/40">
                <Car size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  CALIFORNIA ROUTE 1 • PACIFIC COAST HIGHWAY
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-700/50">
                    655 Miles
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">All-American Road • Big Sur Coastal Overland Expedition</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-amber-400 flex items-center gap-1.5">
              <Sunset size={14} className="text-orange-400" /> Sunset at 18:42
            </span>
          </div>
        </div>
      </header>

      {/* Main Road Trip Navigator */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="bg-gradient-to-r from-amber-900/60 via-orange-950/40 to-[#121822] border border-amber-900/40 rounded-2xl p-8 space-y-4 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-600/40">
              Active Road Trip Waypoint
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              {selectedWaypoint.name}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedWaypoint.description}
            </p>
            <div className="flex items-center gap-6 pt-2 font-mono text-xs text-amber-300">
              <span>Mile: {selectedWaypoint.mileMarker} / 655</span>
              <span>Region: {selectedWaypoint.region}</span>
              <span>Classification: {selectedWaypoint.stopType}</span>
            </div>
          </div>
        </section>

        {/* Waypoints Timeline */}
        <section className="space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <MapPin size={16} className="text-amber-400" /> Scenic Highway Waypoints
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {WAYPOINTS.map((wp) => (
              <div
                key={wp.name}
                onClick={() => setSelectedWaypoint(wp)}
                className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                  selectedWaypoint.name === wp.name
                    ? 'bg-amber-950/40 border-amber-500 text-white shadow-lg'
                    : 'bg-[#141923] border-slate-800 text-slate-300 hover:border-amber-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-amber-400">
                    <span>Mile {wp.mileMarker}</span>
                    <span className="text-slate-400">{wp.stopType}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1.5 leading-snug">{wp.name}</h4>
                </div>
                <p className="text-xs text-slate-400 leading-snug">{wp.region}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="road-trip" />
    </div>
  );
};

export default PacificCoastHighwayRoadTripWebsite;
