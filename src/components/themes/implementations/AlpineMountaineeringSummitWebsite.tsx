'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Mountain, Compass, ShieldAlert, Thermometer, Wind, AlertTriangle, CheckCircle, Navigation } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AscentRoute {
  name: string;
  grade: string;
  elevation: string;
  ascentTime: string;
  avalancheRisk: 'Low (1)' | 'Moderate (2)' | 'Considerable (3)' | 'High (4)';
  conditions: string;
}

const ROUTES: AscentRoute[] = [
  { name: 'Matterhorn Hörnli Ridge (Northeast Face)', grade: 'AD (III+ Rock / 45° Ice)', elevation: '4,478 m', ascentTime: '9–11 Hours', avalancheRisk: 'Moderate (2)', conditions: 'Firm crampon snow above Solvay Bivouac. Verglas on upper slabs.' },
  { name: 'Eiger Nordwand (Heckmair Route)', grade: 'ED2 (V / M5 / 70° Ice)', elevation: '3,967 m', ascentTime: '2–3 Days Alpine Style', avalancheRisk: 'Considerable (3)', conditions: 'Traverse of the Gods in mixed conditions. Ice fields brittle in early morning.' },
  { name: 'Grandes Jorasses (Walker Spur)', grade: 'ED1 (VI / 5c / M4)', elevation: '4,208 m', ascentTime: '14–18 Hours', avalancheRisk: 'Low (1)', conditions: 'Granite crack systems completely dry. Rebuffat corner in prime shape.' },
];

export const AlpineMountaineeringSummitWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedRoute, setSelectedRoute] = useState<AscentRoute>(ROUTES[0]);

  return (
    <div className="relative min-h-screen bg-[#0d0f14] text-slate-100 font-sans selection:bg-orange-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="adventure" isStandalone={isStandalone} />
      <div id="hero">
      {/* High-Altitude Header */}
      <header className=" bg-[#141822]/95 backdrop-blur border-b border-orange-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-orange-400 text-xs font-semibold border border-orange-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-orange-950/50">
                <Mountain size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  CHAMONIX ALPINE GUIDE & SUMMIT OUTFITTER
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-orange-950 text-orange-300 border border-orange-700/50">
                    UIAGM / IFMGA Certified
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">High-Altitude Alpine Route Conditions & Avalanche Risk Bulletin</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-orange-400 bg-orange-950/60 px-3 py-1 rounded border border-orange-600/40 font-bold">
              <AlertTriangle size={13} className="text-amber-400" /> Avalanche Danger: Level 2 (Moderate)
            </span>
          </div>
        </div>
      </header>

      {/* Main Mountaineering View */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Ascent Route Dossier */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-gradient-to-r from-[#1a2233] via-[#151a26] to-[#0f131c] border border-orange-900/30 rounded-2xl p-8 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-mono px-3 py-1 rounded-full bg-orange-950 text-orange-300 border border-orange-700/50">
                  Alpine Grade: {selectedRoute.grade}
                </span>
                <span className="font-mono text-xs text-slate-400">Peak: {selectedRoute.elevation}</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                {selectedRoute.name}
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedRoute.conditions}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-xs font-mono">
                <div className="bg-[#0b0e14] p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Summit Altitude</div>
                  <div className="text-base font-bold text-orange-400 mt-0.5">{selectedRoute.elevation}</div>
                </div>
                <div className="bg-[#0b0e14] p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Ascent Time</div>
                  <div className="text-base font-bold text-white mt-0.5">{selectedRoute.ascentTime}</div>
                </div>
                <div className="bg-[#0b0e14] p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Avalanche Risk</div>
                  <div className="text-base font-bold text-amber-300 mt-0.5">{selectedRoute.avalancheRisk}</div>
                </div>
                <div className="bg-[#0b0e14] p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px]">Rescue Beacon</div>
                  <div className="text-base font-bold text-emerald-400 mt-0.5">RECCO / GPS Active</div>
                </div>
              </div>
            </div>
          </div>

          {/* Route List */}
          <div className="lg:col-span-4 bg-[#141822] border border-orange-900/30 rounded-2xl p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Mountain size={16} className="text-orange-400" /> Classic Alpine Ascents
            </h3>

            <div className="space-y-3">
              {ROUTES.map((route) => (
                <div
                  key={route.name}
                  onClick={() => setSelectedRoute(route)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedRoute.name === route.name
                      ? 'bg-orange-950/50 border-orange-500 text-white shadow-md'
                      : 'bg-[#0d1017] border-slate-800 text-slate-300 hover:border-orange-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{route.elevation}</span>
                    <span className="text-[10px] font-mono text-orange-300">{route.grade}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1 leading-snug">{route.name}</h4>
                  <div className="text-[11px] text-slate-400 mt-2 font-mono">{route.ascentTime}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="adventure" />
    </div>
  );
};

export default AlpineMountaineeringSummitWebsite;
