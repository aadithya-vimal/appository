"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Box, 
  Orbit, 
  Layers, 
  Glasses, 
  Sparkles, 
  Rotate3d, 
  Move3d, 
  Maximize2, 
  Volume2, 
  Sliders, 
  Compass, 
  Radio
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SpatialAnchor {
  id: string;
  name: string;
  depthMeters: number;
  rotationEuler: string;
  spatialAudio: string;
  polyCount: string;
}

interface Immersive3DProps {
  isStandalone?: boolean;
}

export const ImmersiveThreeDimensionalSpatialWebWebsite: React.FC<Immersive3DProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [fieldOfView, setFieldOfView] = useState<number>(75);
  const [depthOcclusion, setDepthOcclusion] = useState<number>(85);
  const [activePreset, setActivePreset] = useState<"orbit" | "first-person" | "volumetric">("volumetric");
  const [selectedAnchorId, setSelectedAnchorId] = useState<string>("NODE-01");

  const spatialNodes: SpatialAnchor[] = [
    {
      id: "NODE-01",
      name: "Volumetric Data Prism",
      depthMeters: 2.4,
      rotationEuler: "Pitch: 14°, Yaw: -45°, Roll: 0°",
      spatialAudio: "Ambisonic B-Format 48kHz",
      polyCount: "142,500 Poly"
    },
    {
      id: "NODE-02",
      name: "Holographic Workspace Canvas",
      depthMeters: 1.2,
      rotationEuler: "Pitch: 0°, Yaw: 12°, Roll: 0°",
      spatialAudio: "Binaural Head-Tracked",
      polyCount: "88,200 Poly"
    },
    {
      id: "NODE-03",
      name: "Spatial Coordinate Gizmo",
      depthMeters: 3.8,
      rotationEuler: "Pitch: -30°, Yaw: 90°, Roll: 15°",
      spatialAudio: "Omnidirectional Point Source",
      polyCount: "210,000 Poly"
    }
  ];

  const currentNode = spatialNodes.find((n) => n.id === selectedAnchorId) || spatialNodes[0];

  return (
    <div className={`relative min-h-screen bg-[#060810] text-[#c9d4ea] font-sans selection:bg-cyan-500 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="immersive-3d" isStandalone={isStandalone} />
      <div id="hero">
      <header className="border-b border-[#182035] bg-[#0c1020]/90 backdrop-blur px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-black font-bold shadow-[0_0_15px_#06b6d4]">
              <Box className="w-4 h-4 text-black" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight uppercase text-white font-mono">
                WEBXR // SPATIAL COMPUTING ENGINE
              </h1>
              <p className="text-[11px] text-cyan-400/80 font-mono">
                6DOF VOLUMETRIC VIEWPORT &bull; STEREO OCCLUSION
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-2.5 py-1 rounded bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 font-bold">
              OPENXR COMPLIANT
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main 3D Spatial Canvas Simulation */}
          <div className="lg:col-span-8 bg-[#090d1a] border border-[#1b2542] rounded-2xl p-4 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center text-xs font-mono text-cyan-400 border-b border-[#18223d] pb-2">
              <span className="text-white font-bold uppercase">{activePreset} RENDERER</span>
              <span>FOV: {fieldOfView}° &bull; DEPTH BUFFER: 32-BIT Z</span>
            </div>

            {/* 3D Wireframe Scene Simulation */}
            <div className="relative aspect-[16/10] w-full bg-[#04060d] rounded-xl overflow-hidden flex items-center justify-center border border-[#141b30]">
              <div 
                className="w-56 h-56 border-2 border-cyan-500/80 rounded-2xl relative flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.3)]"
                style={{
                  transform: `perspective(600px) rotateX(${fieldOfView * 0.3}deg) rotateY(${depthOcclusion * 0.4}deg)`,
                }}
              >
                <div className="absolute inset-2 border border-dashed border-blue-400/60 rounded-xl" />
                <div className="w-24 h-24 bg-gradient-to-tr from-cyan-500/30 to-blue-600/30 border border-cyan-300 rounded-lg flex items-center justify-center">
                  <Glasses className="w-8 h-8 text-cyan-300 animate-pulse" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 bg-black/70 px-3 py-1 rounded text-[11px] font-mono text-cyan-400 border border-cyan-900">
                ACTIVE NODE: {currentNode.name} ({currentNode.depthMeters}m depth)
              </div>
            </div>

            <div className="flex gap-2 font-mono text-xs">
              {(["volumetric", "orbit", "first-person"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActivePreset(mode)}
                  className={`px-3 py-1.5 rounded text-xs font-bold uppercase transition-all ${
                    activePreset === mode
                      ? "bg-cyan-500 text-black shadow-md"
                      : "bg-[#10172a] text-neutral-400 border border-[#1e2a4a] hover:text-white"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Right Parameters */}
          <aside className="lg:col-span-4 bg-[#090d1a] border border-[#1b2542] rounded-2xl p-5 space-y-4 font-mono text-xs">
            <h3 className="text-sm font-bold uppercase text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              Spatial Frustum Controls
            </h3>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Field of View (FOV):</span>
                <span className="text-cyan-400 font-bold">{fieldOfView}°</span>
              </div>
              <input 
                type="range"
                min="45"
                max="120"
                value={fieldOfView}
                onChange={(e) => setFieldOfView(parseInt(e.target.value))}
                className="w-full accent-cyan-400 bg-[#162038]"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Depth Occlusion Buffer:</span>
                <span className="text-blue-400 font-bold">{depthOcclusion}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                value={depthOcclusion}
                onChange={(e) => setDepthOcclusion(parseInt(e.target.value))}
                className="w-full accent-blue-400 bg-[#162038]"
              />
            </div>

            <div className="border-t border-[#18223d] pt-3 space-y-2">
              <span className="text-neutral-400 text-[11px] block">NODE TELEMETRY:</span>
              <div className="p-3 bg-[#05070e] border border-[#151c30] rounded text-[11px] space-y-1">
                <div>ROTATION: {currentNode.rotationEuler}</div>
                <div>AUDIO: {currentNode.spatialAudio}</div>
                <div>POLYS: {currentNode.polyCount}</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Spatial Anchors Selector */}
        <section className="space-y-4 pt-4">
          <h3 className="text-sm font-bold uppercase font-mono text-white">
            SPATIAL ANCHOR HIERARCHY
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {spatialNodes.map((node) => (
              <button
                key={node.id}
                onClick={() => setSelectedAnchorId(node.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  node.id === selectedAnchorId
                    ? "border-cyan-500 bg-[#10172a] shadow-lg"
                    : "border-[#1b2542] bg-[#090d1a] hover:border-neutral-600"
                }`}
              >
                <span className="text-xs font-mono text-cyan-400 font-bold block">{node.id}</span>
                <h4 className="text-sm font-bold text-white mb-1">{node.name}</h4>
                <span className="text-xs font-mono text-neutral-400">DEPTH: {node.depthMeters} METERS</span>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="immersive-3d" />
    </div>
  );
};

export default ImmersiveThreeDimensionalSpatialWebWebsite;
