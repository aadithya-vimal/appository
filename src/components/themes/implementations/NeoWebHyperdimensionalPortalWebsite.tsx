"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Globe2, 
  Layers, 
  Cpu, 
  Sparkles, 
  Compass, 
  Zap, 
  Share2, 
  ChevronRight,
  Shield,
  Activity,
  Boxes,
  Maximize2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NeoWebProps {
  isStandalone?: boolean;
}

export const NeoWebHyperdimensionalPortalWebsite: React.FC<NeoWebProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedDimension, setSelectedDimension] = useState(0);
  const [warpIntensity, setWarpIntensity] = useState(72);
  const [isHyperlinkActive, setIsHyperlinkActive] = useState(false);

  const spatialRealms = [
    {
      id: "REALM-01",
      title: "Omni-Spatial Holo-Loom",
      type: "Spatial Compute Network",
      nodes: "18,492 Nodes",
      bandwidth: "4.8 Tbps",
      latency: "0.4ms",
      desc: "A decentralized hyper-dimensional protocol routing spatial WebXR geometries across distributed GPU clusters in real-time.",
      gradient: "from-fuchsia-600 via-violet-600 to-cyan-500",
      accent: "text-fuchsia-400",
      border: "border-fuchsia-500/40"
    },
    {
      id: "REALM-02",
      title: "Crystalline Vector Fabric",
      type: "Topological Data Layer",
      nodes: "42,100 Nodes",
      bandwidth: "12.2 Tbps",
      latency: "0.2ms",
      desc: "Higher-dimensional embedding vectors allowing real-time semantic traversal through latent metaverse clusters.",
      gradient: "from-cyan-500 via-blue-600 to-indigo-700",
      accent: "text-cyan-400",
      border: "border-cyan-500/40"
    },
    {
      id: "REALM-03",
      title: "Neural Mesh Synthesizer",
      type: "Volumetric World Engine",
      nodes: "9,850 Nodes",
      bandwidth: "8.1 Tbps",
      latency: "0.7ms",
      desc: "Real-time Gaussian splat streaming engine converting plain text prompts into persistent multi-user interactive spaces.",
      gradient: "from-emerald-400 via-teal-500 to-cyan-600",
      accent: "text-emerald-400",
      border: "border-emerald-500/40"
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#070913] text-slate-100 font-sans selection:bg-fuchsia-500 selection:text-white antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="neo-web" isStandalone={isStandalone} />
      <div id="hero">
      {/* Background Holographic Aura */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-fuchsia-600/20 via-purple-600/10 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-gradient-to-tl from-cyan-500/20 via-blue-600/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Futuristic Neo-Web Header */}
      <header className="relative z-20 border-b border-white/10 bg-[#070913]/80 backdrop-blur-xl px-6 py-4 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-cyan-400 p-[1px] shadow-lg shadow-fuchsia-500/20">
            <div className="w-full h-full bg-black/80 rounded-xl flex items-center justify-center">
              <Boxes className="w-4 h-4 text-cyan-300 animate-spin" style={{ animationDuration: "12s" }} />
            </div>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white flex items-center gap-2">
              <span>NEO-WEB</span>
              <span className="text-[10px] bg-fuchsia-500/20 text-fuchsia-300 px-2 py-0.5 rounded-full border border-fuchsia-500/30">
                GEN-4 PROTOCOL
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">HYPERDIMENSIONAL DISTRIBUTED SPATIAL FABRIC</p>
          </div>
        </div>

        {/* Live Network Telemetry */}
        <div className="hidden lg:flex items-center space-x-6 text-xs font-mono text-slate-400 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur">
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-slate-200">GLOBAL MESH: SYNCHRONIZED</span>
          </div>
          <span className="text-slate-600">|</span>
          <div>LATENCY: <strong className="text-cyan-400">0.32ms</strong></div>
          <span className="text-slate-600">|</span>
          <div>TOPOLOGY: <strong className="text-fuchsia-400">6D CALABI-YAU</strong></div>
        </div>

        <button 
          onClick={() => setIsHyperlinkActive(!isHyperlinkActive)}
          className="px-4 py-2 bg-gradient-to-r from-fuchsia-600 to-cyan-500 hover:from-fuchsia-500 hover:to-cyan-400 text-white font-medium text-xs rounded-lg shadow-lg shadow-fuchsia-500/25 transition-all flex items-center space-x-2"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>INITIALIZE PORTAL</span>
        </button>
      </header>

      {/* Main Spatial Stage */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-10 space-y-12">
        {/* Holographic Hero Banner */}
        <section className="relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-8 lg:p-12 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>POST-FLAT SCREEN ARCHITECTURE</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                The Web Is No Longer A Document. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-300 to-cyan-400">
                  It Is A Continuum.
                </span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
                Neo-Web replaces static URLs with hyper-spatial coordinates. Traverse sovereign generative realms, stream volumetric meshes with zero-latency WebGPU shaders, and interact in persistent multidimensional spaces.
              </p>

              {/* Slider for Warp Field Intensity */}
              <div className="pt-4 border-t border-white/10 max-w-md space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>HYPER-WARP HARMONIC:</span>
                  <span className="text-fuchsia-400 font-bold">{warpIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={warpIntensity}
                  onChange={(e) => setWarpIntensity(Number(e.target.value))}
                  className="w-full accent-fuchsia-500 bg-white/10 h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Visual 3D Spatial Canvas Node */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl bg-gradient-to-tr from-fuchsia-500/20 via-cyan-500/10 to-transparent border border-white/20 backdrop-blur-xl p-6 flex flex-col justify-between shadow-2xl group hover:border-fuchsia-400 transition-all">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <span>WARP HARMONIC: {warpIntensity}</span>
                  <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                </div>

                {/* Concentric Crystalline Rings */}
                <div className="relative flex items-center justify-center my-auto">
                  <div 
                    className="w-40 h-40 rounded-full border border-dashed border-fuchsia-400/50 animate-spin" 
                    style={{ animationDuration: `${200 / warpIntensity}s` }} 
                  />
                  <div 
                    className="absolute w-28 h-28 rounded-full border border-cyan-400/60 animate-spin" 
                    style={{ animationDuration: `${120 / warpIntensity}s`, animationDirection: "reverse" }} 
                  />
                  <div className="absolute text-center">
                    <Boxes className="w-10 h-10 text-white mx-auto drop-shadow-[0_0_12px_rgba(232,121,249,0.8)]" />
                  </div>
                </div>

                <div className="text-center font-mono text-xs text-slate-300">
                  HYPER-NODE: 0xNEO_771A
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Spatial Realms Directory */}
        <section className="space-y-6">
          <div className="flex justify-between items-end border-b border-white/10 pb-4">
            <div>
              <h3 className="text-xl font-bold text-white tracking-wide">Connected Sovereign Realms</h3>
              <p className="text-xs text-slate-400 font-mono mt-1">
                TOPOLOGICAL DIRECTORY OF MULTI-USER SPATIAL WORLDS
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500">3 REALMS ACTIVE</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spatialRealms.map((realm, idx) => (
              <div
                key={realm.id}
                onClick={() => setSelectedDimension(idx)}
                className={`p-6 rounded-xl border backdrop-blur-xl transition-all cursor-pointer ${
                  selectedDimension === idx
                    ? "bg-white/[0.08] border-fuchsia-500 shadow-xl shadow-fuchsia-500/10 scale-[1.02]"
                    : "bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-white/5 border ${realm.border} ${realm.accent}`}>
                    {realm.id}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">{realm.type}</span>
                </div>

                <h4 className="text-lg font-bold text-white mb-2">{realm.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-6 font-light">{realm.desc}</p>

                <div className={`grid gap-2 pt-4 border-t border-white/10 text-center font-mono text-[11px] ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
                  <div>
                    <div className="text-slate-500 text-[9px]">NODES</div>
                    <div className="text-white font-semibold mt-0.5">{realm.nodes}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[9px]">THROUGHPUT</div>
                    <div className="text-cyan-400 font-semibold mt-0.5">{realm.bandwidth}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-[9px]">LATENCY</div>
                    <div className="text-emerald-400 font-semibold mt-0.5">{realm.latency}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="neo-web" footerNote={"© 2026 NEO-WEB SPATIAL FOUNDATION // OPEN SPECIFICATION 4.0"} />
    </div>
  );
};
