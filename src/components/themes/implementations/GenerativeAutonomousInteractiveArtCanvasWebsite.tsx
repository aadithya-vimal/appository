"use client";

import React, { useState, useEffect, useRef } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Palette, 
  Sparkles, 
  Layers, 
  Sliders, 
  RefreshCw, 
  Download, 
  Play, 
  Pause, 
  Eye, 
  Maximize2, 
  Share2, 
  Shuffle,
  Compass,
  Cpu
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface GenerativeArtProps {
  isStandalone?: boolean;
}

export const GenerativeAutonomousInteractiveArtCanvasWebsite: React.FC<GenerativeArtProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeAlgorithm, setActiveAlgorithm] = useState<"flow-field" | "lissajous" | "reaction-diffusion">("flow-field");
  const [particleDensity, setParticleDensity] = useState<number>(300);
  const [seedNumber, setSeedNumber] = useState<number>(42891);
  const [timeStep, setTimeStep] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const colors = ["#f43f5e", "#a855f7", "#06b6d4", "#10b981", "#fbbf24"];

  useEffect(() => {
    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let t = timeStep;

    const render = () => {
      if (!isPlaying) return;
      t += 0.015;
      setTimeStep(t);

      ctx.fillStyle = "rgba(10, 10, 14, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const count = Math.min(particleDensity, 200);

      if (activeAlgorithm === "flow-field") {
        for (let i = 0; i < count; i++) {
          const angle = Math.sin(i * 0.08 + t) * Math.PI * 2 + Math.cos(i * 0.05 + t * 0.5) * Math.PI;
          const radius = 100 + Math.sin(t * 0.5 + i) * 60;
          const cx = canvas.width / 2 + Math.cos(angle) * radius;
          const cy = canvas.height / 2 + Math.sin(angle) * radius;

          ctx.beginPath();
          ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = colors[i % colors.length];
          ctx.fill();
        }
      } else if (activeAlgorithm === "lissajous") {
        ctx.beginPath();
        for (let i = 0; i < Math.PI * 2; i += 0.04) {
          const x = canvas.width / 2 + 130 * Math.sin(3 * i + t);
          const y = canvas.height / 2 + 130 * Math.sin(4 * i);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = colors[0];
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else {
        for (let i = 0; i < 30; i++) {
          const angle = (i / 30) * Math.PI * 2;
          const r = 70 + Math.sin(i * 3 + t * 2) * 40;
          const x = canvas.width / 2 + Math.cos(angle) * r;
          const y = canvas.height / 2 + Math.sin(angle) * r;

          ctx.fillStyle = colors[i % colors.length];
          ctx.fillRect(x - 2, y - 2, 4, 4);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, activeAlgorithm, particleDensity]);

  return (
    <div className={`relative min-h-screen bg-[#08080c] text-[#ececf1] font-sans selection:bg-rose-500 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="interactive-art" isStandalone={isStandalone} />
      <div id="hero">
      <header className="border-b border-[#20202c] bg-[#0c0c14]/90 backdrop-blur px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-rose-500 to-purple-500 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight uppercase text-white font-mono">
                SYNTHESIS // AUTONOMOUS GENERATIVE ART
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-3 py-1.5 rounded bg-[#1b1b26] border border-[#2f2f42] text-white flex items-center gap-1.5"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              onClick={() => setSeedNumber(Math.floor(Math.random() * 900000) + 100000)}
              className="px-3 py-1.5 rounded bg-rose-600 text-white font-bold flex items-center gap-1.5"
            >
              <Shuffle className="w-3.5 h-3.5" /> Mutate
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#0f0f18] border border-[#232336] rounded-2xl p-4 space-y-4">
            <div className="flex justify-between text-xs font-mono text-neutral-400 border-b border-[#202030] pb-2">
              <span className="text-white font-bold uppercase">{activeAlgorithm}</span>
              <span>SEED #{seedNumber}</span>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#050508] rounded-xl overflow-hidden flex items-center justify-center border border-[#1b1b28]">
              <canvas 
                ref={canvasRef}
                width={700}
                height={420}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex gap-2">
              {(["flow-field", "lissajous", "reaction-diffusion"] as const).map((algo) => (
                <button
                  key={algo}
                  onClick={() => setActiveAlgorithm(algo)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                    activeAlgorithm === algo
                      ? "bg-rose-500 text-white"
                      : "bg-[#181824] text-neutral-400 border border-[#252538]"
                  }`}
                >
                  {algo.replace("-", " ")}
                </button>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#0f0f18] border border-[#232336] rounded-2xl p-5 space-y-4 font-mono text-xs">
            <h3 className="text-sm font-bold uppercase text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-rose-400" />
              Controls
            </h3>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Particles:</span>
                <span className="text-rose-400 font-bold">{particleDensity}</span>
              </div>
              <input 
                type="range"
                min="50"
                max="600"
                step="25"
                value={particleDensity}
                onChange={(e) => setParticleDensity(parseInt(e.target.value))}
                className="w-full accent-rose-500 bg-[#1e1e2d]"
              />
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="interactive-art" />
    </div>
  );
};

export default GenerativeAutonomousInteractiveArtCanvasWebsite;
