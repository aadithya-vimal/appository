"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { Eye, Layers, Box, Sparkles, Navigation, Globe, Shield, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const HolographicPhysicalOcclusionMixedRealityWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [occlusionShader, setOcclusionShader] = useState<'depth-stencil' | 'neural-radiance' | 'point-cloud'>('depth-stencil');
  const [anchoredHolograms, setAnchoredHolograms] = useState(6);

  return (
    <div className={`relative min-h-screen bg-[#07090E] text-[#E2E8F0] font-mono selection:bg-[#00E5FF] selection:text-black ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="mixed-reality" isStandalone={isStandalone} />
      <div id="hero">
      {/* MR HUD Header */}
      <header className="border-b border-[#00E5FF]/30 bg-[#0B0F19]/90 backdrop-blur-xl px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00E5FF] to-[#7928CA] flex items-center justify-center text-black font-black shadow-[0_0_15px_#00E5FF]">
            <Box className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-black uppercase tracking-wider text-white">MIXED_REALITY &bull; OCCLUSION ENGINE</h1>
            <p className="text-[10px] text-[#00E5FF]">6-DoF Real-Time Physical Depth Stenciling</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setOcclusionShader('depth-stencil')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${occlusionShader === 'depth-stencil' ? 'bg-[#00E5FF] text-black border-white shadow-[0_0_10px_#00E5FF]' : 'bg-[#151D2F] text-slate-300 border-slate-700'}`}
          >
            Depth Stencil
          </button>
          <button
            onClick={() => setOcclusionShader('neural-radiance')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${occlusionShader === 'neural-radiance' ? 'bg-[#00E5FF] text-black border-white shadow-[0_0_10px_#00E5FF]' : 'bg-[#151D2F] text-slate-300 border-slate-700'}`}
          >
            NeRF 3D
          </button>
          <button
            onClick={() => setOcclusionShader('point-cloud')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${occlusionShader === 'point-cloud' ? 'bg-[#00E5FF] text-black border-white shadow-[0_0_10px_#00E5FF]' : 'bg-[#151D2F] text-slate-300 border-slate-700'}`}
          >
            Point Cloud
          </button>
        </div>
      </header>

      {/* Main Holographic Space */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        <section className="bg-[#0B0F19] border border-[#00E5FF]/40 rounded-3xl p-8 relative overflow-hidden shadow-[0_0_30px_rgba(0,229,255,0.15)]">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs text-[#00E5FF] font-bold uppercase tracking-widest flex items-center gap-2">
              <Eye className="w-4 h-4" /> Spatial Anchoring Pipeline
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tight leading-tight">
              Photorealistic Blending of Real and Synthetic
            </h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans">
              Dynamic physical hand and furniture masking, real-time directional photon bouncing, and persistent coordinate frames across multiple users.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => setAnchoredHolograms(h => h + 1)}
                className="px-5 py-2.5 bg-[#00E5FF] hover:bg-[#33ECFF] text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-[0_0_15px_#00E5FF] transition-all"
              >
                + Anchor 3D Hologram
              </button>
              <span className="text-xs text-slate-400">
                Active Spatial Anchors: <strong className="text-white">{anchoredHolograms} Nodes</strong>
              </span>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0D1322] border border-[#00E5FF]/20 rounded-2xl p-6">
            <h3 className="text-base font-bold text-white mb-2 uppercase">Semantic Scene Segmentation</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Neural vision network labels tables, floors, ceilings, and human bodies in 3ms to manage physics collision meshes.
            </p>
          </div>
          <div className="bg-[#0D1322] border border-[#7928CA]/40 rounded-2xl p-6">
            <h3 className="text-base font-bold text-white mb-2 uppercase">Bidirectional Lighting Estimation</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              HDRI ambient probes extract real sunlight and lamp shadows, projecting matching virtual shadows onto physical tabletops.
            </p>
          </div>
          <div className="bg-[#0D1322] border border-[#00E5FF]/20 rounded-2xl p-6">
            <h3 className="text-base font-bold text-white mb-2 uppercase">Cross-Device Spatial Relocalization</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Multi-user collaborative workspace syncs spatial origin points via visual feature descriptors with &lt; 2mm drift.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="mixed-reality" footerNote={"© 2026 Mixed Reality Holographic Consortium · OpenXR Volumetric Specification"} />
    </div>
  );
};

export default HolographicPhysicalOcclusionMixedRealityWebsite;
