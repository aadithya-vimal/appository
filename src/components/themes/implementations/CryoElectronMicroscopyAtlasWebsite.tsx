'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Eye, Disc, Sliders, Shield, Layers, ZoomIn } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DensityMap {
  id: string;
  name: string;
  resolution: string;
  particlesPicked: string;
  symmetry: string;
  voltage: string;
  emdbId: string;
}

const CRYO_DATASETS: DensityMap[] = [
  { id: 'MAP-1094', name: '70S Ribosome with EF-Tu and tRNA', resolution: '1.74 Å', particlesPicked: '342,000', symmetry: 'C1', voltage: '300 kV Krios G4', emdbId: 'EMD-39401' },
  { id: 'MAP-1095', name: 'GABA-A Receptor in Desensitized State', resolution: '2.15 Å', particlesPicked: '210,400', symmetry: 'C5', voltage: '300 kV Falcon 4i', emdbId: 'EMD-38102' },
  { id: 'MAP-1096', name: 'Apoferritin Benchmark Standard', resolution: '1.22 Å (Atomic)', particlesPicked: '890,000', symmetry: 'O', voltage: '300 kV K3 BioQuantum', emdbId: 'EMD-29144' },
];

export const CryoElectronMicroscopyAtlasWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeMap, setActiveMap] = useState<DensityMap>(CRYO_DATASETS[0]);
  const [contourLevel, setContourLevel] = useState<number>(3.5);
  const [sliceIndex, setSliceIndex] = useState<number>(128);

  return (
    <div className="relative min-h-screen bg-[#06080e] text-slate-200 font-mono selection:bg-teal-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="microscopy" isStandalone={isStandalone} />
      <div id="hero">
      <header className=" bg-[#0b0e18] border-b border-teal-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-teal-400 font-bold border border-teal-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔬</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  ATLAS CRYO-ELECTRON MICROSCOPY CORE & DENSITY REPOSITORY
                </h1>
                <p className="text-[10px] text-slate-400">Titan Krios 300kV Direct Detector Reconstructions & CTF Estimations</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-teal-950 text-teal-300 px-3 py-1 rounded border border-teal-600/40 font-bold">
              Sub-2.0Å Standard Achieved
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Viewport and controls */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Micrograph Viewport */}
          <div className="lg:col-span-2 bg-[#090d16] border border-teal-900/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-teal-950 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">{activeMap.name}</h3>
                <span className="text-[10px] text-teal-400">EMDB ID: {activeMap.emdbId} • Symmetry: {activeMap.symmetry}</span>
              </div>
              <span className="bg-teal-950 text-teal-300 px-2 py-0.5 rounded border border-teal-800 text-[11px] font-bold">
                Res: {activeMap.resolution}
              </span>
            </div>

            {/* Simulated 3D slice viewport */}
            <div className="relative aspect-video bg-[#030509] border border-teal-900/50 rounded-lg flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(20,184,166,0.15)_0%,_transparent_70%)] pointer-events-none" />
              <div className="text-center space-y-2 z-10">
                <Disc size={64} className="mx-auto text-teal-400/80 animate-spin" style={{ animationDuration: '30s' }} />
                <div className="text-[11px] text-slate-400">Fourier Shell Correlation (FSC 0.143 Cutoff)</div>
                <div className="text-teal-300 font-bold text-sm">{activeMap.resolution} Nyquist Limit</div>
              </div>

              {/* HUD Reticle */}
              <div className="absolute top-3 left-3 text-[10px] text-slate-500">
                <div>Z-Slice: {sliceIndex}/256</div>
                <div>Contour Level: {contourLevel}σ</div>
              </div>
              <div className="absolute bottom-3 right-3 text-[10px] text-teal-500/80 font-mono">
                Detector: Direct Electron K3 / 0.83 Å/px
              </div>
            </div>

            {/* Slider Controls */}
            <div className={`grid gap-4 bg-[#05070d] p-3 rounded-lg border border-teal-950 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Isosurface Contour (σ)</span>
                  <span className="text-teal-400 font-bold">{contourLevel}σ</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="8.0"
                  step="0.1"
                  value={contourLevel}
                  onChange={(e) => setContourLevel(parseFloat(e.target.value))}
                  className="w-full accent-teal-500"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Tomogram Z-Plane Slice</span>
                  <span className="text-teal-400 font-bold">{sliceIndex}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="256"
                  value={sliceIndex}
                  onChange={(e) => setSliceIndex(parseInt(e.target.value))}
                  className="w-full accent-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Dataset Selector */}
          <div className="bg-[#090d16] border border-teal-900/40 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers size={14} className="text-teal-400" /> Active 3D Reconstruction Maps
            </h3>
            <div className="space-y-2.5">
              {CRYO_DATASETS.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveMap(item)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    activeMap.id === item.id
                      ? 'bg-teal-950/60 border-teal-500 text-white'
                      : 'bg-[#060a12] border-teal-950 text-slate-400 hover:border-teal-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-teal-300">{item.id}</span>
                    <span className="font-bold text-emerald-400">{item.resolution}</span>
                  </div>
                  <div className="text-xs text-white mt-1 font-semibold leading-tight">{item.name}</div>
                  <div className="text-[10px] text-slate-500 mt-1">
                    Particles: {item.particlesPicked} • {item.voltage}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="microscopy" />
    </div>
  );
};

export default CryoElectronMicroscopyAtlasWebsite;
