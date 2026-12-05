"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Eye, 
  RotateCw, 
  Sparkles, 
  Activity, 
  Sliders, 
  Layers 
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DisorientingProps {
  isStandalone?: boolean;
}

export const DisorientingVertigoOpticalIllusionWebsite: React.FC<DisorientingProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [spinTick, setSpinTick] = useState(0);
  const [warpLevel, setWarpLevel] = useState(45);

  useEffect(() => {
    const timer = setInterval(() => {
      setSpinTick(t => (t + 1) % 360);
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={`relative min-h-screen bg-black text-white font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="disorienting" isStandalone={isStandalone} />
      <div id="hero">
      {/* Op-Art Header */}
      <header className="border-b-2 border-white bg-black px-6 py-4 flex flex-wrap gap-2 items-center justify-between ">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full border-2 border-white flex items-center justify-center animate-spin" style={{ animationDuration: "8s" }}>
            <Eye className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-black uppercase tracking-widest text-white">
              VERTIGO // OP-ART ILLUSION RUNTIME
            </h1>
            <p className="text-[10px] text-neutral-400">RETINAL MOIRÉ INTERFERENCE &amp; PERCEPTUAL LABYRINTH</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <span>WARP: <strong className="text-cyan-400">{warpLevel}%</strong></span>
        </div>
      </header>

      {/* Main Op-Art Vortex Canvas */}
      <main className="max-w-5xl mx-auto p-6 space-y-8">
        <div className="border-4 border-white bg-neutral-950 p-8 min-h-[480px] rounded-none flex flex-col justify-between relative overflow-hidden shadow-2xl">
          {/* Rotating Moiré Pattern Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
            <div 
              className="w-60 h-60 sm:w-96 sm:h-96 max-w-full border-4 border-dashed border-white rounded-full transition-transform duration-75"
              style={{ transform: `rotate(${spinTick}deg) scale(${1 + warpLevel / 100})` }}
            />
            <div 
              className="absolute w-full max-w-full sm:w-72 h-72 border-4 border-dotted border-cyan-400 rounded-full transition-transform duration-75"
              style={{ transform: `rotate(${-spinTick * 1.5}deg)` }}
            />
            <div 
              className="absolute w-52 h-52 border-2 border-dashed border-rose-500 rounded-full transition-transform duration-75"
              style={{ transform: `rotate(${spinTick * 2}deg)` }}
            />
          </div>

          <div className="z-10 flex justify-between items-start text-xs border-b border-neutral-700 pb-3">
            <span className="font-bold uppercase tracking-wider bg-white text-black px-2 py-0.5">
              EXPERIMENT: RETINAL ADAPTATION
            </span>
            <span>ANGLE: {spinTick}°</span>
          </div>

          {/* Center Perceptual Core */}
          <div className="z-10 text-center py-12 space-y-4 max-w-lg mx-auto bg-black/80 backdrop-blur p-8 border-2 border-white">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-none text-white drop-shadow-[2px_2px_0px_#cyan]">
              Reality Is A Construct Of Optical Delay
            </h2>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">
              High-frequency alternating contours trigger micro-saccadic eye oscillations, creating illusory motion vectors directly in the visual cortex.
            </p>
          </div>

          {/* Interactive Warp Slider */}
          <div className="z-10 flex flex-col sm:flex-row justify-between items-center gap-4 bg-black/80 border-t border-neutral-700 pt-4 text-xs">
            <div className="flex items-center space-x-3 w-full sm:w-80">
              <span className="text-neutral-400">DISORIENTATION:</span>
              <input
                type="range"
                min="10"
                max="100"
                value={warpLevel}
                onChange={(e) => setWarpLevel(Number(e.target.value))}
                className="flex-1 accent-white bg-neutral-800 h-1.5 rounded cursor-pointer"
              />
            </div>
            <div className="text-[10px] text-neutral-500">
              CAUTION: VISUAL STIMULUS RUNTIME
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="disorienting" footerNote={"© 2026 VERTIGO OP-ART EXPERIMENTS // KINETIC RETINAL RESEARCH"} />
    </div>
  );
};
