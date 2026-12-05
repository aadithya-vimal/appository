"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Glasses, Layers, Wifi, Radio, Cpu, Sparkles, Navigation, ShieldCheck } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const SpatialPervasivePostMobileComputingWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [spatialMode, setSpatialMode] = useState<'hud' | 'haptic' | 'retinal'>('hud');
  const [occlusionLevel, setOcclusionLevel] = useState(80);

  return (
    <div className={`relative min-h-screen bg-[#05060A] text-[#F0F4FF] font-sans selection:bg-[#00F0FF] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="post-mobile" isStandalone={isStandalone} />
      <div id="hero">
      {/* Pervasive HUD Header */}
      <header className="border-b border-[#00F0FF]/30 bg-[#05060A]/80 backdrop-blur-2xl ">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#7000FF] flex items-center justify-center text-black font-black shadow-[0_0_15px_#00F0FF]">
              <Glasses className="w-5 h-5 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-wider text-white">
                PERVASIVE POST-MOBILE
              </h1>
              <p className="text-[11px] font-mono text-[#00F0FF]">Zero Rectangular Glass Screens &bull; Direct Spatial Ray-Tracing</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#0E1322] border border-[#00F0FF]/30 rounded-2xl p-1.5 text-xs font-mono">
            <button
              onClick={() => setSpatialMode('hud')}
              className={`px-3 py-1 rounded-xl transition-all ${spatialMode === 'hud' ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_10px_#00F0FF]' : 'text-slate-400 hover:text-white'}`}
            >
              👓 Micro-OLED Waveguide
            </button>
            <button
              onClick={() => setSpatialMode('haptic')}
              className={`px-3 py-1 rounded-xl transition-all ${spatialMode === 'haptic' ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_10px_#00F0FF]' : 'text-slate-400 hover:text-white'}`}
            >
              🖐 Neural Wristband
            </button>
            <button
              onClick={() => setSpatialMode('retinal')}
              className={`px-3 py-1 rounded-xl transition-all ${spatialMode === 'retinal' ? 'bg-[#00F0FF] text-black font-bold shadow-[0_0_10px_#00F0FF]' : 'text-slate-400 hover:text-white'}`}
            >
              👁 Retinal Laser Projection
            </button>
          </div>
        </div>
      </header>

      {/* Main Spatial Surface */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <section className="bg-gradient-to-r from-[#0C101D] via-[#090D18] to-[#120D24] border border-[#00F0FF]/40 rounded-3xl p-8 shadow-[0_0_30px_rgba(0,240,255,0.15)] relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#00F0FF]/10 border border-[#00F0FF]/40 rounded-full text-xs font-mono text-[#00F0FF]">
              <Radio className="w-3.5 h-3.5 animate-pulse" /> Ultra-Wideband Spatial Mesh Active
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              Beyond the 6-Inch Smartphone Slab
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-sans">
              Computing dissolves into the surrounding physical geometry. Interfaces anchor to coffee tables, kitchen counters, and ambient air volumes with sub-millimeter LiDAR precision.
            </p>
          </div>
        </section>

        {/* Spatial Architecture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0E1322] border border-[#00F0FF]/20 rounded-3xl p-6 shadow-lg hover:border-[#00F0FF]/60 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] mb-4">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Foveated Rendering Pipeline</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Eye-tracking cameras track gaze direction at 240Hz, rendering 8K photorealism strictly where the fovea focuses while conserving 85% GPU compute.
            </p>
          </div>

          <div className="bg-[#0E1322] border border-[#7000FF]/20 rounded-3xl p-6 shadow-lg hover:border-[#7000FF]/60 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#7000FF]/10 border border-[#7000FF]/40 flex items-center justify-center text-[#B388FF] mb-4">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Physical Real-World Occlusion</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Real-time depth maps enable virtual UI entities to realistically hide behind physical hands, doorways, and furniture without clipping artifacts.
            </p>
          </div>

          <div className="bg-[#0E1322] border border-[#00F0FF]/20 rounded-3xl p-6 shadow-lg hover:border-[#00F0FF]/60 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/40 flex items-center justify-center text-[#00F0FF] mb-4">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Surface Acoustic Haptics</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Ultrasonic mid-air pressure waves simulate textured buttons, sliders, and toggle tactile clicks suspended in open air.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="post-mobile" footerNote={"© 2026 Pervasive Computing Consortium · OpenXR 2.0 Standard Ambient Spatial Telemetry: Latency &lt; 4ms"} />
    </div>
  );
};

export default SpatialPervasivePostMobileComputingWebsite;
