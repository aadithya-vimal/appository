'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Globe, Map, Layers, Compass, Sliders, Eye, Sparkles, Navigation } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AtlasLayer {
  id: string;
  name: string;
  category: string;
  projection: string;
  metric: string;
}

const ATLAS_LAYERS: AtlasLayer[] = [
  { id: 'TECTONIC-01', name: 'Global Lithospheric Tectonic Plates & Fault Lines', category: 'Geology & Geophysics', projection: 'Winkel Tripel', metric: '14 Major Plates • 42 Minor Microplates' },
  { id: 'BIOME-02', name: 'Koppen-Geiger Planetary Climate & Biome Zones', category: 'Bioclimatology', projection: 'Robinson Equal-Area', metric: '30 Climate Classifications' },
  { id: 'OCEAN-03', name: 'Thermohaline Oceanic Circulation & Deep Currents', category: 'Oceanography', projection: 'Mollweide Pseudocylindrical', metric: 'Global Conveyor Belt Velocity' },
];

export const GlobalThematicAtlasWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeLayer, setActiveLayer] = useState<AtlasLayer>(ATLAS_LAYERS[0]);
  const [projection, setProjection] = useState<string>('Winkel Tripel');

  return (
    <div className="relative min-h-screen bg-[#080f1e] text-slate-200 font-sans selection:bg-cyan-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="atlas" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#0d1830]/95 backdrop-blur border-b border-cyan-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-cyan-400 text-xs font-semibold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-950/50">
                <Globe size={18} />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  ORBIS TERRARUM THEMATIC GEOGRAPHICAL ATLAS
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-700/50">
                    WGS84 Ellipsoid
                  </span>
                </h1>
                <p className="text-[11px] text-cyan-300/70">Cartographic Projections, Biogeography & Lithospheric Dynamics</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded border border-cyan-600/40">
              Projection: {projection}
            </span>
          </div>
        </div>
      </header>

      {/* Main Atlas View */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Atlas Map Viewport */}
          <div className="lg:col-span-8 bg-[#0c162c] border border-cyan-900/40 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-cyan-950 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">{activeLayer.name}</h3>
                <span className="text-xs text-cyan-400 font-mono">Category: {activeLayer.category}</span>
              </div>
              <span className="bg-cyan-950 text-cyan-300 px-2.5 py-1 rounded border border-cyan-700/50 font-mono text-xs">
                {activeLayer.metric}
              </span>
            </div>

            {/* Simulated World Projection Sphere / Map */}
            <div className="relative aspect-[16/9] bg-[#050a14] border border-cyan-950 rounded-xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(6,182,212,0.1)_0%,_transparent_75%)] pointer-events-none" />

              {/* Grid Lines */}
              <svg className="absolute inset-0 w-full h-full stroke-cyan-500/20 fill-none" viewBox="0 0 500 280">
                <ellipse cx="250" cy="140" rx="220" ry="120" strokeWidth="1.5" />
                <line x1="30" y1="140" x2="470" y2="140" strokeWidth="1" strokeDasharray="4,2" />
                <line x1="250" y1="20" x2="250" y2="260" strokeWidth="1" strokeDasharray="4,2" />
                <ellipse cx="250" cy="140" rx="140" ry="120" strokeWidth="0.8" strokeOpacity="0.4" />
                <ellipse cx="250" cy="140" rx="60" ry="120" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="60" y1="80" x2="440" y2="80" strokeWidth="0.8" strokeOpacity="0.3" />
                <line x1="60" y1="200" x2="440" y2="200" strokeWidth="0.8" strokeOpacity="0.3" />
              </svg>

              <div className="relative z-10 text-center space-y-2">
                <Globe size={56} className="mx-auto text-cyan-400/80 animate-pulse" />
                <div className="text-sm font-bold text-white">{activeLayer.name}</div>
                <div className="text-xs text-slate-400 font-mono">1:10,000,000 True Scale at Equator</div>
              </div>

              <div className="absolute bottom-3 left-3 text-[10px] font-mono text-slate-500 bg-black/60 px-2 py-1 rounded">
                Center: 0°00&apos;N, 0°00&apos;E (Prime Meridian)
              </div>
            </div>

            {/* Projection Selector */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#081020] p-3 rounded-lg border border-cyan-950 text-xs">
              <span className="text-slate-400 flex items-center gap-1.5 font-semibold">
                <Sliders size={14} className="text-cyan-400" /> Projection Transform:
              </span>
              <div className="flex gap-2">
                {['Winkel Tripel', 'Robinson Equal-Area', 'Mollweide'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setProjection(p)}
                    className={`px-3 py-1 rounded transition-colors ${
                      projection === p
                        ? 'bg-cyan-600 text-slate-950 font-bold'
                        : 'bg-[#0c162c] text-slate-300 hover:text-white'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Thematic Layers List */}
          <div className="lg:col-span-4 bg-[#0c162c] border border-cyan-900/40 rounded-2xl p-6 space-y-4 shadow-2xl">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers size={16} className="text-cyan-400" /> Thematic Earth Overlays
            </h4>

            <div className="space-y-3">
              {ATLAS_LAYERS.map((layer) => (
                <div
                  key={layer.id}
                  onClick={() => {
                    setActiveLayer(layer);
                    setProjection(layer.projection);
                  }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    activeLayer.id === layer.id
                      ? 'bg-cyan-950/60 border-cyan-500 text-white shadow-lg'
                      : 'bg-[#081020] border-cyan-950 text-slate-400 hover:border-cyan-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-cyan-300 font-bold">{layer.id}</span>
                    <span className="text-[10px] text-slate-500">{layer.projection}</span>
                  </div>
                  <h5 className="text-sm font-bold text-white mt-1 leading-snug">{layer.name}</h5>
                  <div className="text-[11px] text-slate-400 mt-2">{layer.metric}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="atlas" />
    </div>
  );
};

export default GlobalThematicAtlasWebsite;
