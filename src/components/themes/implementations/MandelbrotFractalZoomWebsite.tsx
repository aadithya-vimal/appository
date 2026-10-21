"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sparkles, Compass, Sliders, Maximize2, Zap } from "lucide-react";

export const MandelbrotFractalZoomWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [zoomLevel, setZoomLevel] = useState(1000);

  return (
    <div className="relative min-h-screen w-full bg-[#040112] text-[#F3E8FF] font-mono selection:bg-[#F59E0B] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F59E0B] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-[0_0_20px_#F59E0B]"
        >
          ← APPOSITORY // MANDELBROT-SET
        </a>
      )}

      {/* Mandelbrot fractal container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#F59E0B] bg-[#0E0624] p-8 sm:p-14 space-y-6 shadow-[0_0_50px_rgba(245,158,11,0.3)] relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-purple-950 pb-3">
            <span className="text-[#F59E0B]">BENOIT MANDELBROT // COMPLEX QUADRATIC POLYNOMIAL zn+1 = zn² + c</span>
            <span className="text-[#06B6D4]">ZOOM MAGNIFICATION: {zoomLevel.toLocaleString()}×</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Infinite Zoom &amp;<br /><span className="text-[#F59E0B]">Seahorse Valley</span>
              </h1>
              <p className="text-xs sm:text-sm text-purple-200/80 max-w-md leading-relaxed font-sans pt-2">
                Iterating complex numbers to test bounded orbit conditions, uncovering infinite recursive self-similarity, Julia island spirals, and endless fractal coastlines.
              </p>
            </div>

            {/* Fractal Zoom Controller */}
            <div className="p-4 bg-[#180A3C] border border-[#F59E0B] rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-purple-300 font-bold uppercase block">COORDINATE ZOOM</span>
              <div className="text-3xl font-black text-[#F59E0B]">{zoomLevel.toLocaleString()}×</div>
              <button
                onClick={() => setZoomLevel((z) => (z >= 1000000 ? 1000 : z * 10))}
                className="px-4 py-2 bg-[#F59E0B] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                DEEP ZOOM (×10)
              </button>
            </div>
          </div>
        </header>

        {/* Complex Plane Coordinates */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "-0.7436438870", label: "Real Axis (Re)", sub: "Target Coordinate Center" },
            { metric: "+0.1318259042", label: "Imaginary Axis (Im)", sub: "Seahorse Valley Spiral" },
            { metric: "1,000 ITERS", label: "Escape Iterations", sub: "Orbit Divergence Limit" },
            { metric: "D = 2.0", label: "Hausdorff Dimension", sub: "Boundary Fractal Geometry" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#0E0624] border border-purple-900/60 space-y-1">
              <span className="text-[10px] text-[#F59E0B] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-xs sm:text-sm font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-purple-300/60 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Iconic Fractal Landmarks */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              landmark: "SEAHORSE VALLEY",
              coord: "c = -0.75 + 0.1i",
              desc: "Infinitely cascading double-spiral tendrils resembling interlocking seahorse tails winding into eternal miniature copies.",
            },
            {
              landmark: "ELEPHANT VALLEY",
              coord: "c = 0.25 + 0.0i",
              desc: "Rounded bulbous lobes curving inward like the trunks of marching elephants supporting satellite cardioid bodies.",
            },
            {
              landmark: "MINI-MANDELBROT ISLE",
              coord: "Deep Zoom Satellite Copy",
              desc: "Exact miniature replicas of the entire original cardioid structure buried billions of layers deep inside filament webs.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E0624] border border-purple-950 space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase">{card.coord}</span>
              <h3 className="text-sm font-bold text-white uppercase">{card.landmark}</h3>
              <p className="text-xs text-purple-200/70 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-purple-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-purple-400/50 uppercase tracking-widest font-bold">
          <span>IBM THOMAS J. WATSON RESEARCH CENTER FRACTAL GEOMETRY 1980</span>
          <span>COMPLEXITY BORN FROM ULTIMATE SIMPLICITY</span>
        </footer>
      </div>
    </div>
  );
};
