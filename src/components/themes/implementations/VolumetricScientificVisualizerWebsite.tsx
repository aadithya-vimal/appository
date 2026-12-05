'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Box, Sliders, Layers, Eye, RefreshCw, Palette, Compass } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface VisualizerPreset {
  id: string;
  name: string;
  domain: string;
  voxels: string;
  colormap: string;
  isoValue: number;
}

const PRESETS: VisualizerPreset[] = [
  { id: 'VIS-01', name: 'Mantle Convection Plume Simulation', domain: 'Geophysics / CFD', voxels: '512 x 512 x 256', colormap: 'Inferno', isoValue: 0.62 },
  { id: 'VIS-02', name: 'Supernova Remnant Hydrodynamics', domain: 'Astrophysics', voxels: '1024 x 1024 x 1024', colormap: 'Plasma', isoValue: 0.45 },
  { id: 'VIS-03', name: 'Synaptic Vesicle Exocytosis Density', domain: 'Molecular Biophysics', voxels: '256 x 256 x 128', colormap: 'Viridis', isoValue: 0.78 },
];

export const VolumetricScientificVisualizerWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activePreset, setActivePreset] = useState<VisualizerPreset>(PRESETS[0]);
  const [colormap, setColormap] = useState<string>('Inferno');
  const [stepSize, setStepSize] = useState<number>(0.005);
  const [opacity, setOpacity] = useState<number>(0.85);

  return (
    <div className="relative min-h-screen bg-[#06070c] text-slate-200 font-mono selection:bg-orange-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="scientific-visualization" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0c0e17] border-b border-orange-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-orange-400 font-bold border border-orange-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🌌</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  VOLUMETRIC SCIENTIFIC RENDERING & RAYCASTING STUDIO
                </h1>
                <p className="text-[10px] text-slate-400">Direct Volume Rendering (DVR) & Multi-dimensional Scalar Field Visualizer</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-orange-950 text-orange-400 px-3 py-1 rounded border border-orange-600/40 font-bold flex items-center gap-1.5">
              <Box size={13} /> WebGPU Raymarch 120 FPS
            </span>
          </div>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main 3D Canvas Mockup */}
          <div className="lg:col-span-2 bg-[#090b14] border border-orange-900/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-orange-950 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">{activePreset.name}</h3>
                <span className="text-[10px] text-orange-400">Domain: {activePreset.domain} • Grid: {activePreset.voxels}</span>
              </div>
              <span className="bg-orange-950 text-orange-300 px-2 py-0.5 rounded border border-orange-800 text-[11px] font-bold">
                Shader: DVR-EmissionAbsorption
              </span>
            </div>

            {/* Simulated 3D Volumetric Viewport */}
            <div className="relative aspect-video bg-[#020306] border border-orange-950 rounded-lg flex items-center justify-center overflow-hidden">
              <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                  background:
                    colormap === 'Inferno'
                      ? 'radial-gradient(circle at center, #f97316 0%, #7c2d12 40%, #000000 70%)'
                      : colormap === 'Viridis'
                      ? 'radial-gradient(circle at center, #22c55e 0%, #1e3a8a 50%, #000000 70%)'
                      : 'radial-gradient(circle at center, #ec4899 0%, #4338ca 50%, #000000 70%)',
                }}
              />

              <div className="relative z-10 text-center space-y-2">
                <Box size={72} className="mx-auto text-orange-400/80 animate-pulse" />
                <div className="text-[11px] text-slate-300 font-bold">Isosurface Threshold: {activePreset.isoValue}</div>
                <div className="text-[10px] text-slate-500">Raymarch Step: {stepSize} • Colormap: {colormap}</div>
              </div>

              {/* Viewport HUD */}
              <div className="absolute top-3 left-3 text-[10px] text-slate-500 space-y-0.5">
                <div>Camera: Orbit (Az: 45°, El: 30°)</div>
                <div>FOV: 60° Perspective</div>
                <div>Transfer Function: Linear Piecewise</div>
              </div>

              <div className="absolute bottom-3 right-3 text-[10px] text-orange-400/80 font-mono">
                GPU Memory: 1.4 GB / 8.0 GB
              </div>
            </div>

            {/* Shader Parameters Slider Bar */}
            <div className={`grid gap-4 bg-[#05060b] p-3 rounded-lg border border-orange-950 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Raymarch Step Size (dt)</span>
                  <span className="text-orange-400 font-bold">{stepSize}</span>
                </div>
                <input
                  type="range"
                  min="0.001"
                  max="0.02"
                  step="0.001"
                  value={stepSize}
                  onChange={(e) => setStepSize(parseFloat(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Volume Opacity Multiplier</span>
                  <span className="text-orange-400 font-bold">{Math.round(opacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={opacity}
                  onChange={(e) => setOpacity(parseFloat(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Preset Selection & Palettes */}
          <div className="bg-[#090b14] border border-orange-900/40 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers size={14} className="text-orange-400" /> Scientific Dataset Presets
            </h3>

            <div className="space-y-2.5">
              {PRESETS.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setActivePreset(p);
                    setColormap(p.colormap);
                  }}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    activePreset.id === p.id
                      ? 'bg-orange-950/60 border-orange-500 text-white'
                      : 'bg-[#05060b] border-orange-950 text-slate-400 hover:border-orange-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-orange-300">{p.id}</span>
                    <span className="text-[10px] text-slate-400">{p.colormap}</span>
                  </div>
                  <div className="text-xs text-white mt-1 font-bold">{p.name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{p.domain}</div>
                </div>
              ))}
            </div>

            {/* Colormap Selector */}
            <div className="pt-3 border-t border-orange-950 space-y-2">
              <label className="text-slate-400 text-[11px] font-bold flex items-center gap-1.5">
                <Palette size={13} className="text-orange-400" /> Colormap Transfer Function
              </label>
              <div className={`grid gap-2 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
                {['Inferno', 'Viridis', 'Plasma'].map((cm) => (
                  <button
                    key={cm}
                    onClick={() => setColormap(cm)}
                    className={`py-1.5 px-2 rounded border text-center transition-colors ${
                      colormap === cm
                        ? 'bg-orange-600 text-slate-950 font-bold border-orange-400'
                        : 'bg-[#060810] text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {cm}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="scientific-visualization" />
    </div>
  );
};

export default VolumetricScientificVisualizerWebsite;
