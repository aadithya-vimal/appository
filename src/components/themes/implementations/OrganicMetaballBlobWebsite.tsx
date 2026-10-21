"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Droplets, Compass, Shapes } from "lucide-react";

export const OrganicMetaballBlobWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0B0916] text-[#FAF5FF] font-sans selection:bg-[#EC4899] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#06B6D4] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:scale-105 transition-all shadow-[0_0_20px_#EC4899]"
        >
          ← APPOSITORY // METABALL-BLOB
        </a>
      )}

      {/* Floating organic metaball blobs */}
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="border border-pink-500/30 rounded-[40px] bg-gradient-to-b from-pink-950/20 via-transparent to-transparent backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-[0_0_80px_rgba(236,72,153,0.15)] relative">
          <div className="flex justify-between items-center text-xs font-mono text-[#EC4899] uppercase tracking-[0.3em] font-bold border-b border-pink-900/40 pb-3">
            <span>IMPLICIT SURFACE METABALLS // BLINN ISOSURFACE THRESHOLD DYNAMICS</span>
            <span className="text-purple-300">SOFT-BODY GELATINOUS FUSION</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
            Organic Blobs &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EC4899] via-[#A855F7] to-[#06B6D4] font-extralight italic">Metaball Fusion</span>
          </h1>

          <p className="text-xs sm:text-sm text-pink-200/80 max-w-xl leading-relaxed font-light">
            Gooey gelatinous spherical isosurfaces colliding in virtual space, stretching into elastic bridges and melting seamlessly together with smooth organic curvature and specular highlights.
          </p>
        </header>

        {/* Metaball Physics Principles */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              principle: "ISOSURFACE DENSITY FIELD",
              math: "f(x,y,z) = Σ (r² / d²)",
              desc: "Every point in 3D space calculates the sum of inverse squared distances to all center points, rendering solid surfaces where density exceeds a set threshold.",
            },
            {
              principle: "SMOOTH MINIMUM BLENDING",
              math: "smin(a, b, k) Polynomial",
              desc: "Inigo Quilez smooth-minimum function blending intersecting distance fields together without harsh geometric seam lines.",
            },
            {
              principle: "ELASTIC VISCOELASTIC REBOUND",
              math: "Spring-Damper Lattice Physics",
              desc: "Metaball orbs squishing and elongating when bouncing off boundaries, preserving total internal fluid volume like water balloons.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-pink-950/10 border border-pink-500/20 backdrop-blur-xl space-y-2 hover:border-[#EC4899] transition-colors"
            >
              <span className="text-[10px] font-mono text-[#06B6D4] uppercase tracking-wider block font-bold">
                {item.math}
              </span>
              <h3 className="text-base font-semibold text-white">{item.principle}</h3>
              <p className="text-xs text-pink-200/70 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-pink-900/40 pt-6 flex flex-wrap justify-between text-xs font-mono text-pink-400/50 uppercase tracking-widest font-bold">
          <span>JIM BLINN 1982 MOLECULAR MODELING ELECTRON DENSITY VISUALIZATION</span>
          <span>THE ORGANIC PURSUIT OF CURVILINEAR PERFECTION</span>
        </footer>
      </div>
    </div>
  );
};
