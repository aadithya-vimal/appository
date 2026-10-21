"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Image, Sparkles, Compass, Sliders, AlertTriangle } from "lucide-react";

export const JpegCompressionArtifactWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [quality, setQuality] = useState(15);

  return (
    <div className="relative min-h-screen w-full bg-[#080B12] text-[#E2E8F0] font-mono selection:bg-[#F97316] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#F97316] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white hover:text-black transition-all shadow-[0_0_20px_#F97316]"
        >
          ← APPOSITORY // JPEG-DCT-BLOCKS
        </a>
      )}

      {/* JPEG 8x8 DCT compression block container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-[#F97316] bg-[#121826] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-orange-950 pb-3">
            <span className="text-[#F97316]">JPEG LOSS-COMPRESSION // 8×8 DISCRETE COSINE TRANSFORM (DCT)</span>
            <span className="text-yellow-400">QUALITY: {quality}% // HEAVY QUANTIZATION</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                8×8 DCT Blocks &amp;<br /><span className="text-[#F97316]">Mosquito Noise</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed font-sans pt-2">
                Dividing images into 8x8 pixel blocks, zeroing out high-frequency spatial coefficients with aggressive quantization matrices to save bandwidth at the cost of ringing noise.
              </p>
            </div>

            {/* Quality Slider */}
            <div className="p-4 bg-[#182236] border border-orange-800 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-orange-300 font-bold uppercase block">JPEG COMPRESSION</span>
              <div className="text-3xl font-black text-white">{quality}% Q</div>
              <button
                onClick={() => setQuality((q) => (q >= 45 ? 5 : q + 10))}
                className="px-4 py-2 bg-[#F97316] text-white font-black text-xs uppercase rounded hover:bg-white hover:text-black transition-colors"
              >
                CYCLE QUALITY
              </button>
            </div>
          </div>
        </header>

        {/* Compression Codec Metrics */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { metric: "8 × 8 PIXELS", label: "DCT Block Size", sub: "64 Basis Functions" },
            { metric: "YCBCR 4:2:0", label: "Chroma Subsample", sub: "Halved Color Resolution" },
            { metric: "MOSQUITO", label: "Edge Ringing", sub: "High-Frequency Truncation" },
            { metric: "95% LOSS", label: "Data Reduction", sub: "Huffman Entropy Encoded" },
          ].map((item, i) => (
            <div key={i} className="p-5 bg-[#121826] border border-orange-950 space-y-1">
              <span className="text-[10px] text-[#F97316] uppercase tracking-wider block font-bold">
                {item.label}
              </span>
              <div className="text-sm sm:text-base font-black text-white">{item.metric}</div>
              <div className="text-[10px] text-slate-400 font-sans">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* Compression Artifact Signatures */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              signature: "CHECKERBOARD BLOCKING",
              desc: "Discontinuities appearing between adjacent 8x8 pixel tiles when DC coefficients differ substantially from neighboring blocks.",
            },
            {
              signature: "MOSQUITO RINGING NOISE",
              desc: "High-contrast text edges generating fuzzy cloud halos as high-frequency AC sinusoidal frequencies are quantized to zero.",
            },
            {
              signature: "COLOR BLEEDING (4:2:0)",
              desc: "Pure red and blue text smearing into adjacent gray pixels because human vision is less sensitive to spatial color resolution.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#121826] border border-orange-950 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.signature}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-orange-950 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>JOINT PHOTOGRAPHIC EXPERTS GROUP (JPEG) ISO/IEC 10918-1 STANDARD</span>
          <span>THE ICONIC VISUAL SIGNATURE OF EARLY EARLY WORLD WIDE WEB IMAGES</span>
        </footer>
      </div>
    </div>
  );
};
