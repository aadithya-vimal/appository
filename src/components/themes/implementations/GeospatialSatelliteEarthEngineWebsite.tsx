'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Globe, Layers, Satellite, Crosshair, Sliders, Database, Eye, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SpectralBand {
  id: string;
  name: string;
  wavelength: string;
  application: string;
  gsdMeters: number;
}

const SPECTRAL_BANDS: SpectralBand[] = [
  { id: 'B8-NIR', name: 'Near-Infrared (Band 8)', wavelength: '842 nm', application: 'Normalized Difference Vegetation Index (NDVI) & Biomass', gsdMeters: 0.3 },
  { id: 'B11-SWIR', name: 'Short-Wave Infrared (Band 11)', wavelength: '1,610 nm', application: 'Soil Moisture, Mineralogy & Burn Severity Index', gsdMeters: 0.5 },
  { id: 'SAR-C', name: 'Synthetic Aperture Radar (C-Band)', wavelength: '5.6 cm (5.405 GHz)', application: 'Interferometric Coherence & All-Weather Surface Deformation', gsdMeters: 1.0 },
];

export const GeospatialSatelliteEarthEngineWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedBand, setSelectedBand] = useState<SpectralBand>(SPECTRAL_BANDS[0]);
  const [cloudCoverMax, setCloudCoverMax] = useState<number>(10);

  return (
    <div className="relative min-h-screen bg-[#070b12] text-slate-200 font-mono selection:bg-emerald-400 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="geospatial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0d1522] border-b border-emerald-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🛰️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  TERRA-ENGINE MULTISPECTRAL GEOSPATIAL GIS CORE
                </h1>
                <p className="text-[10px] text-slate-400">Sentinel-2 / WorldView-4 High-Resolution Orthorectified Raster Pipeline</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-emerald-950 text-emerald-300 px-3 py-1 rounded border border-emerald-600/40 font-bold">
              Ground Sampling Distance: {selectedBand.gsdMeters}m / px
            </span>
          </div>
        </div>
      </header>

      {/* Main Satellite View */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main GeoTIFF Canvas Mockup */}
          <div className="lg:col-span-8 bg-[#0f1928] border border-emerald-900/40 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-emerald-950 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">{selectedBand.name}</h3>
                <span className="text-[10px] text-emerald-400">Wavelength: {selectedBand.wavelength}</span>
              </div>
              <span className="bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 text-[11px] font-bold">
                Cloud Filter: &lt; {cloudCoverMax}%
              </span>
            </div>

            {/* Simulated Satellite Viewport */}
            <div className="relative aspect-[16/9] bg-[#03060a] border border-emerald-950 rounded-xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_60%,_rgba(16,185,129,0.2)_0%,_#03060a_70%)] pointer-events-none" />

              <div className="relative z-10 text-center space-y-2">
                <Satellite size={54} className="mx-auto text-emerald-400/80 animate-pulse" />
                <div className="text-sm font-bold text-white">{selectedBand.application}</div>
                <div className="text-[10px] text-slate-400">Tile: 10TEH • CRS: EPSG:4326 (WGS84)</div>
              </div>

              {/* Bounding Box HUD */}
              <div className="absolute top-3 left-3 text-[10px] text-slate-500 font-mono">
                BBox: [ -122.48, 37.71, -122.35, 37.83 ]
              </div>
              <div className="absolute bottom-3 right-3 text-[10px] text-emerald-400 font-mono bg-black/60 px-2 py-1 rounded">
                Sun Elevation: 58.2° • Azimuth: 142.6°
              </div>
            </div>

            {/* Cloud Filter Slider */}
            <div className="flex items-center justify-between bg-[#09111c] p-3 rounded-lg border border-emerald-950 text-xs">
              <span className="text-slate-400">Maximum Scene Cloud Coverage Threshold:</span>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={cloudCoverMax}
                  onChange={(e) => setCloudCoverMax(parseInt(e.target.value))}
                  className="accent-emerald-500 w-32"
                />
                <span className="font-bold text-emerald-400 font-mono">{cloudCoverMax}%</span>
              </div>
            </div>
          </div>

          {/* Spectral Bands List */}
          <div className="lg:col-span-4 bg-[#0f1928] border border-emerald-900/40 rounded-2xl p-6 space-y-4 shadow-xl">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers size={16} className="text-emerald-400" /> Multispectral Band Radiometry
            </h4>

            <div className="space-y-3">
              {SPECTRAL_BANDS.map((b) => (
                <div
                  key={b.id}
                  onClick={() => setSelectedBand(b)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedBand.id === b.id
                      ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-lg'
                      : 'bg-[#09111c] border-emerald-950 text-slate-400 hover:border-emerald-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                    <span>{b.id}</span>
                    <span>{b.wavelength}</span>
                  </div>
                  <div className="text-sm font-bold text-white mt-1 leading-snug">{b.name}</div>
                  <div className="text-[11px] text-slate-400 mt-2 leading-relaxed">{b.application}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="geospatial" />
    </div>
  );
};

export default GeospatialSatelliteEarthEngineWebsite;
