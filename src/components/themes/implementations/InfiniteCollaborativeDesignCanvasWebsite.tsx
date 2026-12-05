"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  MousePointer, 
  Square, 
  Circle, 
  Type, 
  Hand, 
  Share2, 
  Layers, 
  Sliders, 
  ZoomIn, 
  ZoomOut,
  Users
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CanvasProps {
  isStandalone?: boolean;
}

export const InfiniteCollaborativeDesignCanvasWebsite: React.FC<CanvasProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [activeTool, setActiveTool] = useState<"select" | "frame" | "shape" | "text">("select");
  const [zoom, setZoom] = useState(100);

  const collaborators = [
    { name: "Maya L. (Lead)", color: "bg-rose-500", cursor: "top-20 left-40" },
    { name: "Arthur (Design)", color: "bg-indigo-500", cursor: "top-48 right-64" }
  ];

  return (
    <div className={`relative min-h-screen bg-[#1e1e1e] text-neutral-100 font-sans select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="canvas" isStandalone={isStandalone} />
      <div id="hero">
      {/* Canvas Top Bar */}
      <header className="border-b border-neutral-700/80 bg-[#2c2c2c] px-6 py-2.5 flex flex-wrap gap-2 items-center justify-between ">
        <div className="flex items-center space-x-3">
          <div className="h-7 w-7 rounded bg-gradient-to-tr from-purple-500 to-rose-500 flex items-center justify-center font-bold text-xs text-white">
            ❖
          </div>
          <div>
            <h1 className="text-xs font-bold uppercase tracking-wider text-white">
              CANVAS // INFINITE COLLABORATION
            </h1>
            <p className="text-[9px] text-neutral-400 font-mono">PROJECT: SPATIAL OPERATING SYSTEM V2</p>
          </div>
        </div>

        {/* Center Floating Toolbar */}
        <div className="flex items-center space-x-1 bg-[#1e1e1e] border border-neutral-700 p-1 rounded-lg">
          {[
            { id: "select", icon: MousePointer },
            { id: "frame", icon: Square },
            { id: "shape", icon: Circle },
            { id: "text", icon: Type }
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTool(t.id as any)}
                className={`p-1.5 rounded transition-all ${
                  activeTool === t.id ? "bg-blue-600 text-white" : "text-neutral-400 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* Collaborators & Zoom */}
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="flex -space-x-1.5">
            {collaborators.map((c, i) => (
              <div key={i} className={`w-6 h-6 rounded-full ${c.color} border-2 border-[#2c2c2c] flex items-center justify-center text-[10px] font-bold text-white`}>
                {c.name[0]}
              </div>
            ))}
          </div>

          <div className="flex items-center space-x-1 bg-[#1e1e1e] border border-neutral-700 px-2 py-1 rounded">
            <button onClick={() => setZoom(Math.max(25, zoom - 10))}><ZoomOut className="w-3.5 h-3.5 text-neutral-400" /></button>
            <span className="w-10 text-center font-bold">{zoom}%</span>
            <button onClick={() => setZoom(Math.min(200, zoom + 10))}><ZoomIn className="w-3.5 h-3.5 text-neutral-400" /></button>
          </div>
        </div>
      </header>

      {/* Main Infinite Canvas Artboard Stage */}
      <main className="p-6 relative min-h-[520px] flex items-center justify-center overflow-hidden" style={{
        backgroundImage: "radial-gradient(#333 1px, transparent 1px)",
        backgroundSize: "24px 24px"
      }}>
        {/* Sample Artboard Frame */}
        <div className="border-2 border-blue-500 bg-[#121212] rounded-xl p-6 shadow-2xl w-full max-w-2xl space-y-4">
          <div className="flex justify-between items-center text-xs font-mono text-neutral-400 border-b border-neutral-800 pb-2">
            <span className="font-bold text-white">FRAME: Dashboard Mobile Viewport (390×844)</span>
            <span className="text-blue-400 font-bold">100% VECTOR AUTO-LAYOUT</span>
          </div>

          <div className="p-6 bg-gradient-to-br from-purple-950/40 via-neutral-900 to-black rounded-lg border border-neutral-800 space-y-4">
            <div className="h-6 w-32 bg-blue-600 rounded" />
            <div className="h-20 bg-neutral-800 rounded-lg p-4 flex items-center justify-between">
              <div className="space-y-1">
                <div className="h-3 w-24 bg-neutral-600 rounded" />
                <div className="h-4 w-36 bg-neutral-400 rounded" />
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400" />
            </div>
          </div>
        </div>

        {/* Live Collaborator Cursor Badges */}
        {collaborators.map((c, i) => (
          <div key={i} className={`absolute ${c.cursor} flex items-center space-x-1.5 animate-pulse`}>
            <MousePointer className="w-4 h-4 text-rose-400 fill-rose-400" />
            <span className={`text-[10px] ${c.color} text-white font-bold px-1.5 py-0.5 rounded shadow`}>
              {c.name}
            </span>
          </div>
        ))}
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="canvas" footerNote={"© 2026 INFINITE CANVAS RUNTIME // WEBASSEMBLY 2D VECTOR RENDERING PIPELINE"} />
    </div>
  );
};
