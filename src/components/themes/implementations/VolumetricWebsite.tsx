"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Box, Layers, Maximize2, Sparkles } from "lucide-react";

export const VolumetricWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#060913] text-[#D8E6F8] font-mono selection:bg-[#3B82F6] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#3B82F6] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-blue-600 transition-all shadow-md"
        >
          ← APPOSITORY // VOXEL-3D
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border border-blue-900/40 rounded-3xl bg-[#0B1124] p-8 space-y-4 shadow-2xl">
          <div className="flex justify-between items-center text-[10px] text-blue-400 uppercase tracking-widest font-black border-b border-blue-900/30 pb-3">
            <span>VOLUMETRIC LIGHT FIELD EMITTER // VOX-CHAMBER 8</span>
            <span>VOXEL DENSITY: 1024 × 1024 × 512</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black uppercase tracking-tight text-white">
            Volumetric Display
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Swept-volume spinning helical screen illumination, multi-plane light field rendering, and physical 3D photons suspended within an enclosed transparent chamber.
          </p>
        </header>

        {/* Voxel volume metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "536M VOXELS", label: "Addressable Points", sub: "True 3D Spatial Grid" },
            { metric: "20 GIGAPROJ", label: "Optical Throughput", sub: "Ultra-Fast DLP Projectors" },
            { metric: "360° SWEPT", label: "Radial Viewing Angle", sub: "Multi-User Cooperative" },
            { metric: "24 BIT RGB", label: "Volumetric Color", sub: "Continuous Depth Hue" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-2xl bg-[#0B1124] border border-blue-900/30 space-y-1">
              <span className="text-[10px] text-blue-400 uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-2xl font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Volumetric systems */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "Acoustic Particle Levitation",
              desc: "Ultrasound phased arrays trapping lightweight polystyrene spheres at high speed and illuminating them with synchronized RGB lasers.",
            },
            {
              title: "Helical Swept Volume",
              desc: "A spinning helical diffuser blade rotating at 1,800 RPM while laser beams project consecutive height slices onto its surface.",
            },
            {
              title: "Occlusion Light Field",
              desc: "Polarized light attenuation layers correctly rendering solid surfaces and blocking background photons from bleeding through objects.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 rounded-2xl bg-[#0B1124] border border-blue-900/30 space-y-2">
              <h3 className="text-base font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-blue-900/30 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>SPATIAL COMPUTING BENCHMARK: ISO-VOLUMETRIC</span>
          <span>CHAMBER PRESSURE: HELIUM PURGED ATMOSPHERE</span>
        </footer>
      </div>
    </div>
  );
};
