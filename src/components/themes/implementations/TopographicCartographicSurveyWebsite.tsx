'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Compass, Layers, Map, Eye, Navigation, Crosshair, Sliders, Globe } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const TopographicCartographicSurveyWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [contourIntervalMeters, setContourIntervalMeters] = useState<number>(20);
  const [showShadedRelief, setShowShadedRelief] = useState<boolean>(true);
  const [showUtmGrid, setShowUtmGrid] = useState<boolean>(true);

  return (
    <div className="relative min-h-screen bg-[#11140e] text-[#d6e0cc] font-mono selection:bg-lime-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="cartographic" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#191e15] border-b border-lime-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-lime-400 font-bold border border-lime-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🗺️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  GEODETIC TOPOGRAPHIC CARTOGRAPHY & QUADRANGLE SURVEY
                </h1>
                <p className="text-[10px] text-slate-400">1:24,000 Scale 7.5-Minute Geological Survey • WGS84 / UTM Zone 10N</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-lime-950 text-lime-400 px-3 py-1 rounded border border-lime-600/40 font-bold flex items-center gap-1.5">
              <Crosshair size={13} /> Datum: NAD83 / NAVD88
            </span>
          </div>
        </div>
      </header>

      {/* Main Cartographic Viewport */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Simulated Topographic Map Viewport */}
          <div className="lg:col-span-2 bg-[#171d13] border border-lime-900/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-lime-950 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Mount Rainier 7.5-Minute Quadrangle Sheet</h3>
                <span className="text-[10px] text-lime-400">Universal Transverse Mercator Grid 10TEH 8940 1204</span>
              </div>
              <span className="bg-lime-950 text-lime-300 px-2 py-0.5 rounded border border-lime-800 text-[11px] font-bold">
                Interval: {contourIntervalMeters}m
              </span>
            </div>

            {/* Map Canvas Mockup with SVG Topographic Contours */}
            <div className="relative aspect-video bg-[#0d120a] border border-lime-900/50 rounded-lg flex items-center justify-center overflow-hidden">
              <div
                className={`absolute inset-0 transition-opacity ${
                  showShadedRelief ? 'opacity-30' : 'opacity-5'
                }`}
                style={{
                  background: 'radial-gradient(circle at 60% 40%, #84cc16 0%, #365314 40%, #000000 80%)',
                }}
              />

              {/* Simulated SVG Topographic Elevation Rings */}
              <svg className="absolute inset-0 w-full h-full stroke-lime-500/60 fill-none" viewBox="0 0 400 250">
                <ellipse cx="240" cy="110" rx="20" ry="12" strokeWidth="1.5" />
                <ellipse cx="235" cy="112" rx="45" ry="25" strokeWidth="1" />
                <ellipse cx="230" cy="115" rx="75" ry="42" strokeWidth="1.2" strokeDasharray={showUtmGrid ? 'none' : '4,2'} />
                <ellipse cx="220" cy="120" rx="110" ry="60" strokeWidth="1" />
                <ellipse cx="210" cy="125" rx="150" ry="80" strokeWidth="0.8" />
                <ellipse cx="200" cy="130" rx="195" ry="105" strokeWidth="1.2" />
                {showUtmGrid && (
                  <>
                    <line x1="100" y1="0" x2="100" y2="250" stroke="#84cc16" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3,3" />
                    <line x1="200" y1="0" x2="200" y2="250" stroke="#84cc16" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3,3" />
                    <line x1="300" y1="0" x2="300" y2="250" stroke="#84cc16" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3,3" />
                    <line x1="0" y1="80" x2="400" y2="80" stroke="#84cc16" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3,3" />
                    <line x1="0" y1="160" x2="400" y2="160" stroke="#84cc16" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="3,3" />
                  </>
                )}
              </svg>

              {/* Peak Benchmark Marker */}
              <div className="absolute top-[38%] left-[58%] -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                <span className="text-sm">▲</span>
                <div className="text-[10px] font-bold text-white bg-black/60 px-1 rounded">Columbia Crest 4,392m</div>
              </div>

              {/* Coordinates HUD */}
              <div className="absolute bottom-3 left-3 text-[10px] text-slate-400 bg-black/60 px-2 py-1 rounded">
                Lat: 46°51&apos;10&quot;N • Long: 121°45&apos;37&quot;W
              </div>
              <div className="absolute bottom-3 right-3 text-[10px] text-lime-400 font-mono bg-black/60 px-2 py-1 rounded">
                Scale: 1:24,000 (1 inch = 2,000 ft)
              </div>
            </div>

            {/* Contour Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0d120a] p-3 rounded-lg border border-lime-950">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={showShadedRelief}
                    onChange={(e) => setShowShadedRelief(e.target.checked)}
                    className="accent-lime-500"
                  />
                  Shaded Relief DEM
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
                  <input
                    type="checkbox"
                    checked={showUtmGrid}
                    onChange={(e) => setShowUtmGrid(e.target.checked)}
                    className="accent-lime-500"
                  />
                  1km UTM Grid Lines
                </label>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-400">Contour Step:</span>
                <select
                  value={contourIntervalMeters}
                  onChange={(e) => setContourIntervalMeters(parseInt(e.target.value))}
                  className="bg-[#171d13] border border-lime-900/60 rounded px-2 py-1 text-lime-300 text-xs"
                >
                  <option value={10}>10 Meters</option>
                  <option value={20}>20 Meters (Standard)</option>
                  <option value={50}>50 Meters</option>
                </select>
              </div>
            </div>
          </div>

          {/* Right Geodetic Survey Benchmark Metrics */}
          <div className="bg-[#171d13] border border-lime-900/40 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Compass size={14} className="text-lime-400" /> Geodetic Control Survey Marks
            </h3>

            <div className="space-y-3">
              {[
                { mark: 'BM-RAINIER-01', elevation: '4,392.4 m', description: 'Brass disc in volcanic bedrock summit ridge', type: 'Primary Triangulation Station' },
                { mark: 'BM-PARADISE-08', elevation: '1,647.0 m', description: 'Concrete monument near guide station', type: 'Vertical Control Benchmark' },
                { mark: 'BM-NISQUALLY-14', elevation: '1,210.8 m', description: 'Glacial terminus moraine brass tablet', type: 'Continuous GPS Base Station' },
              ].map((bm) => (
                <div key={bm.mark} className="p-3 bg-[#0d120a] border border-lime-950 rounded-lg space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-lime-300">{bm.mark}</span>
                    <span className="font-bold text-white font-mono">{bm.elevation}</span>
                  </div>
                  <div className="text-[11px] text-slate-300">{bm.description}</div>
                  <div className="text-[10px] text-slate-500">{bm.type}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="cartographic" />
    </div>
  );
};

export default TopographicCartographicSurveyWebsite;
