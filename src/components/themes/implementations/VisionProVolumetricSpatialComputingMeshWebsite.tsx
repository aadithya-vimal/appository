"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Layers, Compass, Box, Sparkles, Navigation, Globe2, Radio, Maximize } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const VisionProVolumetricSpatialComputingMeshWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [immersionLevel, setImmersionLevel] = useState(75);
  const [selectedSpatialWindow, setSelectedSpatialWindow] = useState<'safari' | 'keynote' | 'mindfulness'>('safari');

  return (
    <div className={`relative min-h-screen bg-[#000000] text-[#FFFFFF] font-sans selection:bg-[#30D158] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="spatial-computing" isStandalone={isStandalone} />
      <div id="hero">
      {/* visionOS Translucent Glass Navigation Bar */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-2xl px-6 py-4 ">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white backdrop-blur-xl shadow-lg">
              <Box className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                visionOS 2.0 &bull; SPATIAL MESH
              </h1>
              <p className="text-xs text-white/60">Volumetric Windows &bull; Spatial Audio &bull; 23M Pixels</p>
            </div>
          </div>

          {/* Digital Crown Immersion Dial */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/15">
            <span className="text-xs text-white/70 font-medium">Digital Crown Immersion:</span>
            <input
              type="range"
              min="0"
              max="100"
              value={immersionLevel}
              onChange={(e) => setImmersionLevel(Number(e.target.value))}
              className="w-24 accent-[#30D158]"
            />
            <span className="text-xs font-mono font-bold text-[#30D158]">{immersionLevel}%</span>
          </div>
        </div>
      </header>

      {/* Main Spatial Stage */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Hero Spatial Floating Window */}
        <section className="bg-white/10 backdrop-blur-3xl border border-white/20 rounded-3xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.4)] relative">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 border border-white/20 rounded-full text-xs font-medium text-white/90">
              <Eye className="w-3.5 h-3.5 text-cyan-300" /> Eye Gaze Selection + Subtle Pinch Gesture
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Infinite Canvas Beyond Physical Displays
            </h2>
            <p className="text-sm md:text-base text-white/70 leading-relaxed">
              Arrange apps anywhere in 3D room coordinates. Windows cast realistic soft shadows onto physical tables and reflect ambient room lighting in real-time.
            </p>
          </div>
        </section>

        {/* Volumetric Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 hover:bg-white/10 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Micro-OLED 4K Display</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Custom 3-element catadioptric lenses projecting 23 million pixels across two postage stamp-sized micro-OLED panels with wide DCI-P3 color.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 hover:bg-white/10 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Spatial Audio Ray-Tracing</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Dual-driver audio pods analyze the acoustic materials of your room to bounce sound precisely matching virtual 3D sound sources.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-white/15 rounded-3xl p-6 hover:bg-white/10 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-300 mb-4">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">R1 Real-Time Co-Processor</h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Streams data from 12 cameras, 5 sensors, and 6 microphones to the displays within 12 milliseconds &mdash; 8x faster than the blink of an eye.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="spatial-computing" footerNote={"© 2026 Spatial Computing Ecosystem · Volumetric SDK Apple Vision Pro Compatible · RealityKit 4.0"} />
    </div>
  );
};

export default VisionProVolumetricSpatialComputingMeshWebsite;
