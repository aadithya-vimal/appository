"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Code2, 
  Play, 
  Pause, 
  RotateCcw, 
  Sliders, 
  Download, 
  Copy, 
  Sparkles, 
  Terminal, 
  Layers,
  Settings,
  Maximize2,
  Cpu
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CreativeCodingProps {
  isStandalone?: boolean;
}

export const CreativeCodingAlgorithmicCanvasWebsite: React.FC<CreativeCodingProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeAlgorithm, setActiveAlgorithm] = useState<"noise" | "fractal" | "attractor">("noise");
  const [particleCount, setParticleCount] = useState(1200);
  const [noiseScale, setNoiseScale] = useState(45);
  const [colorSpread, setColorSpread] = useState(80);
  const [frameTick, setFrameTick] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setFrameTick((prev) => (prev + 1) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const codeSnippets = {
    noise: `// Perlin Noise Vector Field Streamline Simulation
void setup() {
  createCanvas(1920, 1080, WEBGL);
  particles = initParticleField(${particleCount});
}

void draw() {
  background(10, 10, 15, 20); // soft trail decay
  for (let p of particles) {
    float angle = noise(p.x * 0.00${noiseScale}, p.y * 0.00${noiseScale}, frameCount * 0.01) * TWO_PI * 4.0;
    p.velocity.fromAngle(angle);
    p.update();
    p.renderTrail(${colorSpread});
  }
}`,
    fractal: `// Recursive Apollonian Gasket Shader (GLSL fragment)
#ifdef GL_ES
precision highp float;
#endif

uniform vec2 u_resolution;
uniform float u_time;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
  vec3 col = vec3(0.0);
  for(int i = 0; i < 8; i++) {
    uv = abs(uv) / dot(uv, uv) - vec2(sin(u_time * 0.2), cos(u_time * 0.3));
    col += 0.05 / length(uv);
  }
  gl_FragColor = vec4(col * vec3(0.9, 0.4, 1.0), 1.0);
}`,
    attractor: `// Strange Attractor Differential Dynamical System (Lorenz-Clifford)
class LorenzAttractor {
  constructor(sigma = 10.0, rho = 28.0, beta = 8.0/3.0) {
    this.sigma = sigma;
    this.rho = rho;
    this.beta = beta;
  }
  step(dt = 0.005) {
    let dx = this.sigma * (this.y - this.x) * dt;
    let dy = (this.x * (this.rho - this.z) - this.y) * dt;
    let dz = (this.x * this.y - this.beta * this.z) * dt;
    this.pos.add(dx, dy, dz);
  }
}`
  };

  return (
    <div className={`relative min-h-screen bg-[#0d1117] text-neutral-200 font-mono antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="creative-coding" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Navbar */}
      <header className="border-b border-neutral-800 bg-[#161b22] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-7 w-7 rounded bg-gradient-to-tr from-cyan-400 to-fuchsia-500 flex items-center justify-center text-black font-black text-xs">
            λ
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
              ALGO.CANVAS // CREATIVE CODING WORKBENCH
            </h1>
            <p className="text-[10px] text-neutral-400">P5.JS • GLSL SHADERS • GENERATIVE PARTICLES</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded text-xs flex items-center space-x-1.5 font-bold transition-all ${
              isPlaying ? "bg-amber-500 text-black" : "bg-emerald-500 text-black"
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? "PAUSE SIM" : "RUN SIM"}</span>
          </button>
          <button 
            onClick={() => setFrameTick(0)}
            className="px-3 py-1.5 rounded bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs border border-neutral-700 flex items-center space-x-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET</span>
          </button>
          <button className="px-3 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center space-x-1">
            <Download className="w-3.5 h-3.5" />
            <span>EXPORT PNG</span>
          </button>
        </div>
      </header>

      {/* Main Grid: Left Canvas Simulator + Right Live Code Editor */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Algorithmic Canvas Viewport */}
        <section className="lg:col-span-7 space-y-4">
          <div className="border border-neutral-800 bg-black rounded-lg overflow-hidden shadow-2xl relative group">
            {/* Viewport Header */}
            <div className="bg-neutral-900 px-4 py-2 border-b border-neutral-800 flex justify-between items-center text-xs text-neutral-400">
              <span className="flex items-center space-x-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white font-semibold">CANVAS: 1920×1080 (WEBGL)</span>
              </span>
              <span>FRAME #{frameTick.toString().padStart(5, "0")}</span>
            </div>

            {/* Simulated Live Particle Canvas */}
            <div className="relative h-80 sm:h-[420px] w-full bg-black flex items-center justify-center overflow-hidden">
              {/* Dynamic Math Graphic Elements */}
              <div 
                className="absolute w-56 h-56 sm:w-80 sm:h-80 max-w-full rounded-full border border-cyan-500/30 transition-transform duration-75"
                style={{
                  transform: `scale(${1 + Math.sin(frameTick * 0.05) * 0.2}) rotate(${frameTick}deg)`
                }}
              />
              <div 
                className="absolute w-60 h-60 rounded-full border border-fuchsia-500/40 transition-transform duration-75"
                style={{
                  transform: `scale(${1 + Math.cos(frameTick * 0.08) * 0.3}) rotate(${-frameTick * 1.5}deg)`
                }}
              />
              <div 
                className="absolute w-60 h-60 sm:w-96 sm:h-96 max-w-full border border-emerald-400/20 rounded-3xl transition-transform duration-75"
                style={{
                  transform: `rotate(${frameTick * 0.5}deg) skew(${Math.sin(frameTick * 0.02) * 10}deg)`
                }}
              />

              {/* Particle Core Emulation */}
              <div className="z-10 text-center bg-neutral-950/80 backdrop-blur-md p-6 border border-neutral-800 rounded-lg">
                <Cpu className="w-8 h-8 text-cyan-400 mx-auto mb-2 animate-bounce" />
                <div className="text-sm font-bold text-white uppercase tracking-wider">
                  {activeAlgorithm === "noise" && "PERLIN NOISE VECTOR FIELD"}
                  {activeAlgorithm === "fractal" && "APOLLONIAN FRACTAL SHADER"}
                  {activeAlgorithm === "attractor" && "LORENZ-CLIFFORD ATTRACTOR"}
                </div>
                <div className="text-xs text-neutral-400 mt-1">
                  Active Particles: <strong className="text-cyan-400">{particleCount}</strong> | Scale: <strong className="text-fuchsia-400">{noiseScale}</strong>
                </div>
              </div>

              {/* Corner HUD */}
              <div className="absolute bottom-3 left-3 text-[10px] text-neutral-500 bg-black/60 px-2 py-1 rounded">
                ALGORITHM: {activeAlgorithm.toUpperCase()}
              </div>
              <div className="absolute bottom-3 right-3 text-[10px] text-neutral-500 bg-black/60 px-2 py-1 rounded">
                GPU BUFFER: OK (60 FPS)
              </div>
            </div>
          </div>

          {/* Interactive Parameter Tuning Sliders */}
          <div className="border border-neutral-800 bg-[#161b22] p-5 rounded-lg space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-white uppercase">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>LIVE PARAMETER MATRIX</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <div className="flex justify-between text-neutral-400 mb-1">
                  <span>PARTICLES:</span>
                  <span className="text-cyan-400 font-bold">{particleCount}</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="4000"
                  step="100"
                  value={particleCount}
                  onChange={(e) => setParticleCount(Number(e.target.value))}
                  className="w-full accent-cyan-400 bg-neutral-800 h-1.5 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-neutral-400 mb-1">
                  <span>NOISE FREQUENCY:</span>
                  <span className="text-fuchsia-400 font-bold">{noiseScale}</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={noiseScale}
                  onChange={(e) => setNoiseScale(Number(e.target.value))}
                  className="w-full accent-fuchsia-400 bg-neutral-800 h-1.5 rounded cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-neutral-400 mb-1">
                  <span>COLOR HARMONIC:</span>
                  <span className="text-emerald-400 font-bold">{colorSpread}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={colorSpread}
                  onChange={(e) => setColorSpread(Number(e.target.value))}
                  className="w-full accent-emerald-400 bg-neutral-800 h-1.5 rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Right: Code Source Editor */}
        <section className="lg:col-span-5 space-y-4">
          <div className="border border-neutral-800 bg-[#161b22] rounded-lg overflow-hidden shadow-2xl flex flex-col h-full">
            {/* Algorithm Tab Switcher */}
            <div className="flex border-b border-neutral-800 bg-neutral-900/90 text-xs">
              {(["noise", "fractal", "attractor"] as const).map((algo) => (
                <button
                  key={algo}
                  onClick={() => setActiveAlgorithm(algo)}
                  className={`px-4 py-2.5 font-bold uppercase transition-all flex items-center space-x-1.5 ${
                    activeAlgorithm === algo
                      ? "bg-[#161b22] text-cyan-300 border-b-2 border-cyan-400"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{algo}</span>
                </button>
              ))}
            </div>

            {/* Code Body */}
            <div className="p-4 bg-[#0d1117] flex-1 overflow-x-auto text-xs font-mono leading-relaxed text-neutral-300">
              <pre className="whitespace-pre">
                <code>{codeSnippets[activeAlgorithm]}</code>
              </pre>
            </div>

            {/* Code Footer Action Bar */}
            <div className="p-3 bg-neutral-900 border-t border-neutral-800 flex justify-between items-center text-xs">
              <span className="text-neutral-500 text-[11px]">FORMAT: JAVASCRIPT / GLSL</span>
              <button 
                onClick={() => navigator.clipboard?.writeText(codeSnippets[activeAlgorithm])}
                className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 rounded flex items-center space-x-1"
              >
                <Copy className="w-3 h-3" />
                <span>COPY SNIPPET</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="creative-coding" footerNote={"© 2026 ALGO.CANVAS CREATIVE COMPUTING LAB // OPEN SOURCE GENERATIVE ENGINE"} />
    </div>
  );
};
