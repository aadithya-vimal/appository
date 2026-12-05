"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Terminal, 
  Cpu, 
  Zap, 
  Eye, 
  Layers, 
  Sliders, 
  Maximize2, 
  RotateCcw, 
  Compass, 
  Sparkles,
  ArrowUpRight,
  Code2,
  Box,
  Radio,
  Share2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface WebExperimentalistProps {
  isStandalone?: boolean;
}

export const WebExperimentalistBrutalistPlaygroundWebsite: React.FC<WebExperimentalistProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [shaderMode, setShaderMode] = useState<"wireframe" | "chromatic" | "glitch" | "raymarch">("chromatic");
  const [entropyLevel, setEntropyLevel] = useState(64);
  const [tick, setTick] = useState(0);
  const [activeExperiment, setActiveExperiment] = useState(0);
  const [isAudioReactive, setIsAudioReactive] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setTick((t) => (t + 1) % 360);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const experiments = [
    {
      id: "EXP-01",
      title: "Non-Euclidean Spatial DOM Tree",
      tags: ["WebGL", "GLSL", "Three.js", "Hyperbolic Geometry"],
      desc: "Simulating hyperbolic spatial tessellations directly inside CSS 3D transformation matrices with real-time coordinate inversion.",
      fps: "120 FPS",
      computeLoad: "14.2% GPU",
      status: "STABLE",
      color: "from-lime-400 to-emerald-500"
    },
    {
      id: "EXP-02",
      title: "Kinetic Fluid Typographic Rasterizer",
      tags: ["Compute Shaders", "Fluid Sim", "Bézier Physics"],
      desc: "Navier-Stokes fluid dynamics reacting to mouse velocity vectors while fragmenting variable glyph contours in real-time.",
      fps: "90 FPS",
      computeLoad: "22.8% GPU",
      status: "LIVE KINETICS",
      color: "from-fuchsia-500 to-cyan-400"
    },
    {
      id: "EXP-03",
      title: "Self-Modifying Quantum Cellular Automata",
      tags: ["Cellular Automata", "WASM", "WebWorker"],
      desc: "Rule-110 discrete computing nodes self-organizing into micro-architectural visual state machines with sound-frequency coupling.",
      fps: "144 FPS",
      computeLoad: "8.6% CPU",
      status: "CONVERGING",
      color: "from-amber-400 to-rose-500"
    },
    {
      id: "EXP-04",
      title: "Bifurcation Point Wave Function Collapse",
      tags: ["Procedural", "Raymarching", "SDF Fields"],
      desc: "Signed distance field volumetric rendering of iterative chaos equations featuring Mandelbulb slicing and ambient occlusion.",
      fps: "60 FPS",
      computeLoad: "31.4% GPU",
      status: "ITERATING",
      color: "from-cyan-400 to-indigo-600"
    }
  ];

  return (
    <div className={`relative min-h-screen bg-black text-neutral-100 font-mono select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="web-experimentalist" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Cyber Brutalist Header */}
      <header className="border-b-2 border-neutral-800 bg-neutral-950/90 backdrop-blur px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="h-6 w-6 bg-lime-400 flex items-center justify-center font-black text-black text-xs animate-pulse">
            ✕
          </div>
          <div>
            <h1 className="text-sm font-black tracking-widest text-lime-400 uppercase">
              LAB.EXPERIMENTALIST // V9.4
            </h1>
            <p className="text-[10px] text-neutral-500">SPECULATIVE DESIGN &amp; ALGORITHMIC INTERFACE LAB</p>
          </div>
        </div>

        {/* Live Metrics Bar */}
        <div className="hidden lg:flex items-center space-x-6 text-xs text-neutral-400 border border-neutral-800 px-3 py-1 bg-neutral-900/60 rounded">
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-lime-400 animate-ping" />
            <span>RENDER PIPELINE: ACTIVE</span>
          </div>
          <div className="text-neutral-600">|</div>
          <div>BUFFER: 4096KB</div>
          <div className="text-neutral-600">|</div>
          <div>ROTATION: {tick}°</div>
          <div className="text-neutral-600">|</div>
          <div className="text-lime-400 font-bold">LATENCY: 1.2ms</div>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center space-x-2">
          {(["chromatic", "wireframe", "glitch", "raymarch"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setShaderMode(mode)}
              className={`text-[11px] uppercase tracking-wider px-2.5 py-1 border font-bold transition-all ${
                shaderMode === mode
                  ? "bg-lime-400 text-black border-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.4)]"
                  : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:border-neutral-600"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </header>

      {/* Main Interactive Stage */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-8">
        {/* Interactive Viewport Canvas Box */}
        <div className="relative border-2 border-neutral-800 bg-neutral-950 p-6 rounded-none overflow-hidden group">
          {/* Background Procedural Grid Gridlines */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle at 50% 50%, rgba(163, 230, 53, 0.15) 1px, transparent 1px)`,
              backgroundSize: "24px 24px"
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-neutral-800/80">
            <div>
              <span className="text-[10px] bg-lime-400/10 text-lime-400 border border-lime-400/30 px-2 py-0.5 uppercase tracking-widest font-semibold">
                ACTIVE LAB NODE #{experiments[activeExperiment].id}
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight mt-2 text-white">
                {experiments[activeExperiment].title}
              </h2>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsAudioReactive(!isAudioReactive)}
                className={`px-3 py-1.5 text-xs border flex items-center space-x-2 transition-all ${
                  isAudioReactive ? "border-lime-400 text-lime-400 bg-lime-950/30" : "border-neutral-800 text-neutral-500"
                }`}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>AUDIO SYNTH: {isAudioReactive ? "ON" : "OFF"}</span>
              </button>
              <button
                onClick={() => setEntropyLevel(Math.floor(Math.random() * 90 + 10))}
                className="px-3 py-1.5 text-xs bg-neutral-900 border border-neutral-700 hover:border-lime-400 text-neutral-200 flex items-center space-x-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RE-SEED</span>
              </button>
            </div>
          </div>

          {/* Procedural Visualizer Canvas Simulation */}
          <div className="relative my-6 h-64 sm:h-96 w-full bg-black border border-neutral-800 flex items-center justify-center overflow-hidden">
            {/* Dynamic Geometry Rings */}
            <div 
              className="absolute w-full max-w-full sm:w-72 h-72 sm:w-96 sm:h-96 border-2 border-dashed border-lime-400/40 rounded-full transition-transform duration-75"
              style={{
                transform: `rotate(${tick * 1.5}deg) scale(${1 + (entropyLevel / 200)})`,
                filter: shaderMode === "chromatic" ? "drop-shadow(3px 0px 0px cyan) drop-shadow(-3px 0px 0px red)" : "none"
              }}
            />
            <div 
              className="absolute w-48 h-48 sm:w-64 sm:h-64 border-2 border-fuchsia-500/50 transition-transform duration-75"
              style={{
                transform: `rotate(${-tick * 2}deg) skew(${tick % 20}deg, ${tick % 10}deg)`,
                borderColor: shaderMode === "glitch" ? "#22c55e" : "#d946ef"
              }}
            />
            
            {/* Center Core Node */}
            <div className="z-10 text-center space-y-2 bg-black/80 backdrop-blur p-6 border border-neutral-700">
              <div className="text-3xl sm:text-5xl font-black text-lime-400 tracking-tighter">
                {experiments[activeExperiment].id}
              </div>
              <p className="text-xs text-neutral-400 max-w-xs sm:max-w-md">
                {experiments[activeExperiment].desc}
              </p>
              <div className="pt-2 flex justify-center items-center space-x-4 text-[11px] text-neutral-500">
                <span>FPS: <strong className="text-white">{experiments[activeExperiment].fps}</strong></span>
                <span>GPU: <strong className="text-lime-400">{experiments[activeExperiment].computeLoad}</strong></span>
                <span>STATUS: <strong className="text-cyan-400">{experiments[activeExperiment].status}</strong></span>
              </div>
            </div>

            {/* Corner Decorative HUD markers */}
            <div className="absolute top-2 left-2 text-[9px] text-neutral-600">POS: [x: {tick * 2}, y: {entropyLevel * 4}]</div>
            <div className="absolute top-2 right-2 text-[9px] text-neutral-600">SHADER: {shaderMode.toUpperCase()}</div>
            <div className="absolute bottom-2 left-2 text-[9px] text-neutral-600">MESH: TRIANGLES (N=48,200)</div>
            <div className="absolute bottom-2 right-2 text-[9px] text-neutral-600">STATE: OK</div>
          </div>

          {/* Interactive Sliders Controller */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-neutral-800 text-xs">
            <div>
              <div className="flex justify-between mb-1 text-neutral-400">
                <span>ENTROPY DENSITY:</span>
                <span className="text-lime-400 font-bold">{entropyLevel}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                value={entropyLevel}
                onChange={(e) => setEntropyLevel(Number(e.target.value))}
                className="w-full accent-lime-400 bg-neutral-900 h-1.5 rounded cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1 text-neutral-400">
                <span>PHASE DISPERSION:</span>
                <span className="text-cyan-400 font-bold">{(tick * 0.8).toFixed(1)} rad</span>
              </div>
              <div className="w-full bg-neutral-900 h-1.5 overflow-hidden">
                <div className="bg-cyan-400 h-full transition-all" style={{ width: `${(tick / 360) * 100}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1 text-neutral-400">
                <span>QUANTUM SAMPLING:</span>
                <span className="text-fuchsia-400 font-bold">16x MSAA</span>
              </div>
              <div className="flex gap-2">
                {["4x", "8x", "16x", "32x"].map((rate) => (
                  <button
                    key={rate}
                    className="flex-1 py-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-[10px] text-center"
                  >
                    {rate}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experiment Registry Index */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold tracking-widest text-neutral-400 uppercase flex items-center space-x-2">
              <Code2 className="w-4 h-4 text-lime-400" />
              <span>EXPERIMENT MANIFEST // ACTIVE RESEARCH REPO</span>
            </h3>
            <span className="text-xs text-neutral-600">TOTAL NODES: 04</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {experiments.map((exp, idx) => (
              <div
                key={exp.id}
                onClick={() => setActiveExperiment(idx)}
                className={`p-5 border-2 cursor-pointer transition-all ${
                  activeExperiment === idx
                    ? "border-lime-400 bg-lime-950/20 shadow-[0_0_20px_rgba(163,230,53,0.15)]"
                    : "border-neutral-800 bg-neutral-950 hover:border-neutral-600"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black text-lime-400 border border-lime-400/40 px-2 py-0.5">
                    {exp.id}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">
                    {exp.status}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{exp.title}</h4>
                <p className="text-xs text-neutral-400 line-clamp-2 mb-4">{exp.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="text-[10px] bg-neutral-900 text-neutral-400 px-2 py-0.5 border border-neutral-800">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Manifesto & Manifesto Feed */}
        <section className="border border-neutral-800 bg-neutral-950 p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-black text-lime-400 uppercase tracking-widest flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>THE POST-STANDARD BROWSER THESIS</span>
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed">
              We reject sterile corporate UI templates. The web canvas is an open computational runtime capable of raw raymarching, non-standard layout paradigms, dynamic typography physics, and emergent generative systems. We build software as living art installations.
            </p>
          </div>
          <div className="border-t lg:border-t-0 lg:border-l border-neutral-800 lg:pl-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="text-[10px] text-neutral-500 uppercase tracking-wider mb-1">CURRENT REVISION</div>
              <div className="text-xs font-bold text-white">git-sha: 8f9c0e2 (HEAD)</div>
              <div className="text-[10px] text-neutral-500 mt-2">LICENSE: MIT DUAL CREATIVE</div>
            </div>
            <button className="w-full py-2 bg-lime-400 hover:bg-lime-300 text-black font-bold text-xs uppercase flex items-center justify-center space-x-2 transition-all">
              <span>EXPLORE GITHUB REPO</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="web-experimentalist" footerNote={"© 2026 LAB.EXPERIMENTALIST // ANONYMOUS ALGORITHMIC CREATIVE ENGINE"} />
    </div>
  );
};
