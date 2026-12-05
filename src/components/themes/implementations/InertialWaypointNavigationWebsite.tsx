'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Compass, Navigation, Crosshair, MapPin, Satellite, ShieldCheck, Activity } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NavigationWaypoint {
  fixName: string;
  latLong: string;
  distanceNm: number;
  bearingMag: number;
  eteMins: number;
}

const FLIGHT_PLAN: NavigationWaypoint[] = [
  { fixName: 'WAYPOINT OCKHAM (OCK)', latLong: '51°18\'18"N, 00°26\'50"W', distanceNm: 0, bearingMag: 268, eteMins: 0 },
  { fixName: 'WAYPOINT KENET (KEN)', latLong: '51°24\'42"N, 01°18\'12"W', distanceNm: 34.2, bearingMag: 274, eteMins: 5 },
  { fixName: 'WAYPOINT DIKAS (DIK)', latLong: '51°32\'10"N, 02°14\'50"W', distanceNm: 72.8, bearingMag: 280, eteMins: 11 },
  { fixName: 'WAYPOINT MERLY (MER)', latLong: '51°45\'30"N, 03°42\'10"W', distanceNm: 138.4, bearingMag: 288, eteMins: 21 },
];

export const InertialWaypointNavigationWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeFix, setActiveFix] = useState<NavigationWaypoint>(FLIGHT_PLAN[1]);

  return (
    <div className="relative min-h-screen bg-[#06090e] text-[#5eead4] font-mono selection:bg-teal-400 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="navigation" isStandalone={isStandalone} />
      <div id="hero">
      {/* Navigation Header */}
      <header className=" bg-[#0c131d] border-b border-teal-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-300 font-bold border border-teal-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🧭</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  LITTON-APOLLO INERTIAL NAVIGATION SYSTEM (INS / RLG)
                </h1>
                <p className="text-[10px] text-slate-400">Ring Laser Gyroscope Triad • Multi-Constellation GNSS Differential Solution</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-teal-950 text-teal-300 px-3 py-1 rounded border border-teal-600/40 font-bold flex items-center gap-1.5">
              <Satellite size={13} className="text-teal-400" /> GPS/Galileo Fix: 3D DGPS (14 Sats)
            </span>
          </div>
        </div>
      </header>

      {/* Main Navigation HUD */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Navigation Status Cards */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#0e1724] border border-teal-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Active Direct-To Waypoint</div>
            <div className="text-lg font-bold text-white font-mono truncate">{activeFix.fixName}</div>
            <div className="text-[10px] text-teal-400">ETE: {activeFix.eteMins} Mins En Route</div>
          </div>

          <div className="bg-[#0e1724] border border-teal-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Great-Circle Distance</div>
            <div className="text-xl font-bold text-teal-300 font-mono">{activeFix.distanceNm} NM</div>
            <div className="text-[10px] text-slate-400">Cross-Track Error (XTE): 0.02 NM</div>
          </div>

          <div className="bg-[#0e1724] border border-teal-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Desired Track (DTK)</div>
            <div className="text-xl font-bold text-amber-300 font-mono">{activeFix.bearingMag}° MAG</div>
            <div className="text-[10px] text-slate-400">Drift Angle: +1.2° Port</div>
          </div>

          <div className="bg-[#0e1724] border border-teal-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Inertial Drift Rate (RLG)</div>
            <div className="text-xl font-bold text-emerald-400 font-mono">0.004 NM / Hr</div>
            <div className="text-[10px] text-emerald-400">Triple-Redundant Kalman Filter</div>
          </div>
        </section>

        {/* Flight Plan Legs */}
        <section className="bg-[#0e1724] border border-teal-900/40 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Navigation size={15} className="text-teal-400" /> Flight Plan Route Waypoint Sequence
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {FLIGHT_PLAN.map((wp) => (
              <div
                key={wp.fixName}
                onClick={() => setActiveFix(wp)}
                className={`p-4 rounded-lg border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  activeFix.fixName === wp.fixName
                    ? 'bg-[#152336] border-teal-500 text-white shadow-md'
                    : 'bg-[#080d15] border-teal-950 text-slate-400 hover:border-teal-800'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-white text-sm">{wp.fixName}</div>
                  <div className="text-[11px] text-slate-400 font-mono">Coords: {wp.latLong}</div>
                </div>

                <div className="flex items-center gap-6 text-xs font-mono">
                  <div>
                    <span className="text-slate-500">Bearing: </span>
                    <strong className="text-amber-300">{wp.bearingMag}°</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Distance: </span>
                    <strong className="text-teal-300">{wp.distanceNm} NM</strong>
                  </div>
                  <span className="text-emerald-400 font-bold">ETE {wp.eteMins}m</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="navigation" />
    </div>
  );
};

export default InertialWaypointNavigationWebsite;
