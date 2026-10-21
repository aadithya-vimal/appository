"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Shapes, Sparkles, Compass, Sliders, RefreshCw } from "lucide-react";

export const MetamorphicGeometryWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [shape, setShape] = useState<"sphere" | "cube" | "torus">("sphere");

  return (
    <div className="relative min-h-screen w-full bg-[#050711] text-[#EDE9FE] font-mono selection:bg-[#8B5CF6] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#8B5CF6] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#06B6D4] hover:text-black transition-all shadow-[0_0_20px_#8B5CF6]"
        >
          ← APPOSITORY // TOPOLOGICAL-MORPH
        </a>
      )}

      {/* Topological morphing shape container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#8B5CF6] bg-[#0E0E22] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(139,92,246,0.3)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-purple-950 pb-3">
            <span className="text-[#06B6D4]">HOMOTOPY TOPOLOGY // VERTEX TARGET INTERPOLATION</span>
            <span className="text-[#8B5CF6]">ACTIVE GEOMETRY: {shape.toUpperCase()}</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Vertex Targets &amp;<br /><span className="text-[#8B5CF6]">Shape Morph</span>
              </h1>
              <p className="text-xs sm:text-sm text-purple-200/80 max-w-md leading-relaxed font-sans pt-2">
                Continuous homeomorphic deformation animating vertex position arrays from spherical coordinates into sharp cubic facets and hollow toroidal rings without tearing polygon topology.
              </p>
            </div>

            {/* Shape Morph Switcher */}
            <div className="p-4 bg-[#141432] border border-purple-800 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-purple-300 font-bold uppercase block">TARGET TOPOLOGY</span>
              <div className="flex gap-2">
                {(["sphere", "cube", "torus"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setShape(s)}
                    className={`px-3 py-1.5 text-xs font-black uppercase rounded ${
                      shape === s ? "bg-[#8B5CF6] text-white" : "bg-[#1E1E46] text-purple-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </header>

        {/* Morphing Mathematical Mechanics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "V(t) = (1-t)A + tB", label: "Linear Lerp", sub: "Vertex Vector Interpolation" },
            { metric: "HOMOMORPHIC", label: "Euler Characteristic", sub: "Preserved Genus Constant" },
            { metric: "1,024 VERTS", label: "Homologous Topology", sub: "1:1 Vertex Correspondence" },
            { metric: "BEZIER EASE", label: "Saccadic Motion", sub: "Smooth Cubic Acceleration" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0E0E22] border border-purple-900/60 space-y-1">
              <span className="text-[10px] text-[#06B6D4] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Morphing Geometries */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              target: "GENUS-0 // SPHERE TO CUBE",
              desc: "Projecting normalized spherical normals onto bounding box planes with smooth exponential clamping along corner edges.",
            },
            {
              target: "GENUS-1 // TORUS MORPH",
              desc: "Inverting polar coordinates into a donut-shaped revolved circle with constant inner hole radius.",
            },
            {
              target: "TOPOLOGICAL HOMEOMORPHISM",
              desc: "Continuous transformation where points close to each other remain close, preventing surface self-intersections.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E0E22] border border-purple-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.target}</h3>
              <p className="text-xs text-purple-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-purple-500/50 uppercase tracking-widest font-bold">
          <span>DIFFERENTIAL TOPOLOGY &amp; COMPUTER ANIMATION BLENDSHAPES</span>
          <span>GEOMETRY IN A CONSTANT STATE OF FLUID METAMORPHOSIS</span>
        </footer>
      </div>
    </div>
  );
};
