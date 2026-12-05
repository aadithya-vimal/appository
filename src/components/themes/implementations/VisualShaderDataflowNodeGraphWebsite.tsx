"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Network, 
  Cpu, 
  Play, 
  RotateCcw, 
  Sparkles, 
  Sliders, 
  Plus, 
  ChevronRight,
  Layers
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface NodeGraphProps {
  isStandalone?: boolean;
}

export const VisualShaderDataflowNodeGraphWebsite: React.FC<NodeGraphProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeNode, setActiveNode] = useState(0);

  const nodes = [
    {
      id: "NODE-01",
      title: "Voronoi Noise Generator",
      type: "PROCEDURAL TEXTURE",
      inputs: ["UV Coordinates", "Scale (42.0)", "Randomness (0.8)"],
      outputs: ["Distance Field", "Color Cells"],
      accent: "border-indigo-500 bg-indigo-950/40"
    },
    {
      id: "NODE-02",
      title: "Fresnel Edge Falloff",
      type: "SURFACE MATH",
      inputs: ["Normal Vector", "View Direction", "Power (3.5)"],
      outputs: ["Facing Ratio Alpha"],
      accent: "border-cyan-500 bg-cyan-950/40"
    },
    {
      id: "NODE-03",
      title: "PBR Master Material Output",
      type: "SURFACE RENDERER",
      inputs: ["Albedo Color", "Metallic (1.0)", "Roughness (0.12)", "Normal Map"],
      outputs: ["Final Pixel Shader"],
      accent: "border-emerald-500 bg-emerald-950/40"
    }
  ];

  return (
    <div className={`relative min-h-screen bg-[#0a0c10] text-slate-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="node-graph" isStandalone={isStandalone} />
      <div id="hero">
      {/* Node Graph Header */}
      <header className="border-b border-slate-800 bg-[#121620] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-black font-black text-xs">
            ⚡
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-wider uppercase text-white">
              NODEFLOW // GLSL DATAFLOW GRAPH EDITOR
            </h1>
            <p className="text-[10px] text-slate-400">PROCEDURAL SHADER COMPOSITION &amp; COMPUTE GRAPH</p>
          </div>
        </div>

        <button className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase rounded transition-all flex items-center space-x-1.5">
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>COMPILE SHADER</span>
        </button>
      </header>

      {/* Main Graph Canvas Area */}
      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="border border-slate-800 bg-[#0e111a] rounded-2xl p-6 min-h-[460px] flex flex-col justify-between shadow-2xl relative overflow-hidden" style={{
          backgroundImage: "radial-gradient(#1e293b 1px, transparent 1px)",
          backgroundSize: "20px 20px"
        }}>
          {/* Node Canvas Header */}
          <div className="flex justify-between items-center text-xs text-slate-400 border-b border-slate-800/80 pb-3 bg-slate-950/80 backdrop-blur p-2 rounded-lg">
            <span>GRAPH: /shaders/holographic_core.glsl</span>
            <span className="text-emerald-400 font-bold">LIVE PREVIEW: 120 FPS</span>
          </div>

          {/* Connected Nodes Mockup */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-auto py-6">
            {nodes.map((node, idx) => (
              <div
                key={node.id}
                onClick={() => setActiveNode(idx)}
                className={`border-2 rounded-xl p-4 shadow-xl cursor-pointer transition-all ${node.accent} ${
                  activeNode === idx ? "ring-2 ring-white scale-[1.02]" : "hover:border-slate-600"
                }`}
              >
                <div className="flex justify-between items-start border-b border-slate-700/60 pb-2 mb-3">
                  <div>
                    <span className="text-[9px] text-slate-400 font-bold uppercase">{node.type}</span>
                    <h4 className="text-xs font-bold text-white mt-0.5">{node.title}</h4>
                  </div>
                  <span className="text-[9px] font-mono text-slate-400">{node.id}</span>
                </div>

                <div className={`grid gap-2 text-[10px] ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
                  {/* Inputs */}
                  <div className="space-y-1">
                    <span className="text-slate-500 font-bold">INPUTS:</span>
                    {node.inputs.map((inp, i) => (
                      <div key={i} className="flex items-center space-x-1 text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span className="truncate">{inp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Outputs */}
                  <div className="space-y-1 text-right">
                    <span className="text-slate-500 font-bold">OUTPUTS:</span>
                    {node.outputs.map((out, i) => (
                      <div key={i} className="flex items-center justify-end space-x-1 text-slate-300">
                        <span className="truncate">{out}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Canvas Footer */}
          <div className="text-xs text-slate-500 bg-slate-950/80 backdrop-blur p-2 rounded-lg border border-slate-800 flex justify-between">
            <span>NODES: 3 TOTAL</span>
            <span>GPU MEMORY: 18 MB ALLOCATED</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="node-graph" footerNote={"© 2026 NODEFLOW VISUAL SHADER SUITE // WEBGPU SPIR-V CODEGEN ENGINE"} />
    </div>
  );
};
