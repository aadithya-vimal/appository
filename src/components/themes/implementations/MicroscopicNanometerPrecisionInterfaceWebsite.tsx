"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Maximize2, 
  Minimize2, 
  ZoomIn, 
  ZoomOut, 
  Layers, 
  Crosshair, 
  Activity, 
  Cpu, 
  Sliders, 
  Compass, 
  Radio, 
  ShieldAlert, 
  Zap, 
  RefreshCw, 
  Database,
  ArrowRight,
  Eye,
  Info,
  CheckCircle2,
  Atom
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface DefectPoint {
  id: string;
  x: number;
  y: number;
  type: "Point Defect" | "Lattice Dislocation" | "Surface Adatom" | "Quantum Vacancy";
  nanometers: number;
  severity: "low" | "medium" | "high";
  confidence: number;
}

interface MicroscopicProps {
  isStandalone?: boolean;
}

export const MicroscopicNanometerPrecisionInterfaceWebsite: React.FC<MicroscopicProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [zoomLevel, setZoomLevel] = useState<number>(500000);
  const [activeLayer, setActiveLayer] = useState<"stm" | "afm" | "tem" | "ebsd">("stm");
  const [scanVoltage, setScanVoltage] = useState<number>(1.25);
  const [tunnelingCurrent, setTunnelingCurrent] = useState<number>(850);
  const [selectedDefect, setSelectedDefect] = useState<DefectPoint | null>(null);
  const [focusDistance, setFocusDistance] = useState<number>(0.34);
  const [autoRaster, setAutoRaster] = useState<boolean>(true);
  const [beamPosition, setBeamPosition] = useState<{ x: number; y: number }>({ x: 48, y: 52 });

  const defects: DefectPoint[] = [
    { id: "DEF-001", x: 28, y: 34, type: "Quantum Vacancy", nanometers: 0.28, severity: "medium", confidence: 99.4 },
    { id: "DEF-002", x: 62, y: 22, type: "Surface Adatom", nanometers: 0.14, severity: "low", confidence: 97.8 },
    { id: "DEF-003", x: 74, y: 68, type: "Lattice Dislocation", nanometers: 1.12, severity: "high", confidence: 99.9 },
    { id: "DEF-004", x: 38, y: 78, type: "Point Defect", nanometers: 0.45, severity: "low", confidence: 96.2 },
    { id: "DEF-005", x: 50, y: 48, type: "Quantum Vacancy", nanometers: 0.31, severity: "medium", confidence: 98.6 },
  ];

  useEffect(() => {
    if (!autoRaster) return;
    const interval = setInterval(() => {
      setBeamPosition((prev) => ({
        x: (prev.x + 0.7) % 90 + 5,
        y: (prev.y + 0.4) % 90 + 5,
      }));
    }, 120);
    return () => clearInterval(interval);
  }, [autoRaster]);

  return (
    <div className={`min-h-screen bg-[#04070d] text-cyan-300 font-mono selection:bg-cyan-500 selection:text-black antialiased relative overflow-x-clip ${isStandalone ? "" : "p-2"}`}>
      <ThemeNavbar slug="microscopic" isStandalone={isStandalone} />
      <div id="hero">
      {/* Background ultra-fine sub-pixel grid */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(34, 211, 238, 0.4) 1px, transparent 0),
            linear-gradient(to right, rgba(34, 211, 238, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(34, 211, 238, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "8px 8px, 32px 32px, 32px 32px"
        }}
      />

      {/* Top Nanoscale Telemetry Banner */}
      <header className="border-b border-cyan-900/60 bg-[#070e1a]/90 backdrop-blur px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-cyan-100 font-bold tracking-widest uppercase">
              SCAN-PROBE // STM-9000-ULTRA
            </span>
            <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-700/50 text-[10px] text-cyan-400">
              ULTRA-HIGH VACUUM 10⁻¹¹ TORR
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-700/50 text-[10px] text-emerald-400">
              CRYO-TEMP: 4.2 K (LHe)
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-cyan-400/80">
            <div>RESOLUTION: <strong className="text-cyan-200">0.01 Å (1.0 pm)</strong></div>
            <div>BIAS: <strong className="text-cyan-200">{scanVoltage.toFixed(2)} V</strong></div>
            <div>TUNNEL: <strong className="text-cyan-200">{tunnelingCurrent} pA</strong></div>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="max-w-7xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Specimen Canvas & Raster Chamber */}
        <section className="lg:col-span-8 space-y-4">
          <div className="relative border border-cyan-800/80 rounded-lg bg-[#02050b] p-4 shadow-[0_0_50px_rgba(6,182,212,0.1)]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-cyan-900/50 text-xs">
              <div className="flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-cyan-400" />
                <span className="font-semibold text-cyan-200">
                  SAMPLE #Si(111)-7x7 RECONSTRUCTED SURFACE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-cyan-400">MAG: {(zoomLevel / 1000).toFixed(0)}kX</span>
                <button 
                  onClick={() => setZoomLevel((z) => Math.min(z + 250000, 5000000))}
                  className="p-1 hover:bg-cyan-900/50 rounded border border-cyan-700/50"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setZoomLevel((z) => Math.max(z - 250000, 50000))}
                  className="p-1 hover:bg-cyan-900/50 rounded border border-cyan-700/50"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => setAutoRaster(!autoRaster)}
                  className={`px-2 py-0.5 rounded text-[10px] border ${
                    autoRaster 
                      ? "bg-cyan-500/20 text-cyan-300 border-cyan-500" 
                      : "bg-zinc-800 text-zinc-400 border-zinc-700"
                  }`}
                >
                  {autoRaster ? "RASTER ACTIVE" : "MANUAL HOLD"}
                </button>
              </div>
            </div>

            {/* Atomic Surface Canvas Simulation */}
            <div className="relative aspect-[4/3] w-full rounded border border-cyan-950 bg-[#030814] overflow-hidden">
              <div 
                className="absolute inset-0 opacity-40 transition-transform duration-300"
                style={{
                  backgroundImage: `
                    radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.9) 2px, transparent 2.5px),
                    radial-gradient(circle at 0% 0%, rgba(34, 211, 238, 0.5) 1.5px, transparent 2px)
                  `,
                  backgroundSize: `${Math.max(12, 10000000 / zoomLevel)}px ${Math.max(12, 10000000 / zoomLevel)}px`
                }}
              />

              <div 
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_15px_#22d3ee] pointer-events-none transition-all duration-75"
                style={{ top: `${beamPosition.y}%` }}
              />
              <div 
                className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-cyan-300 to-transparent shadow-[0_0_15px_#22d3ee] pointer-events-none transition-all duration-75"
                style={{ left: `${beamPosition.x}%` }}
              />

              {defects.map((def) => (
                <button
                  key={def.id}
                  onClick={() => setSelectedDefect(def)}
                  className={`absolute -ml-3 -mt-3 w-6 h-6 rounded-full flex items-center justify-center transition-transform hover:scale-125 ${
                    selectedDefect?.id === def.id
                      ? "bg-amber-500/30 border border-amber-400 text-amber-300"
                      : def.severity === "high"
                      ? "bg-rose-500/20 border border-rose-400 text-rose-300"
                      : "bg-cyan-500/20 border border-cyan-400 text-cyan-300"
                  }`}
                  style={{ left: `${def.x}%`, top: `${def.y}%` }}
                >
                  <span className="text-[9px] font-bold">{def.id.slice(-2)}</span>
                </button>
              ))}

              <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur border border-cyan-800/80 px-3 py-1.5 rounded text-[10px] text-cyan-300">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-16 h-[2px] bg-cyan-400 relative">
                    <div className="absolute left-0 top-[-3px] w-[1px] h-[8px] bg-cyan-400" />
                    <div className="absolute right-0 top-[-3px] w-[1px] h-[8px] bg-cyan-400" />
                  </div>
                  <span>1.00 nm scale</span>
                </div>
                <div className="text-[9px] text-cyan-400/70">Z-RESOLUTION: 0.005 nm</div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {(["stm", "afm", "tem", "ebsd"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActiveLayer(mode)}
                  className={`px-3 py-1.5 rounded border uppercase transition-colors ${
                    activeLayer === mode
                      ? "bg-cyan-500/30 border-cyan-400 text-cyan-100 font-bold"
                      : "bg-cyan-950/40 border-cyan-900/60 text-cyan-400/80 hover:bg-cyan-900/40"
                  }`}
                >
                  {mode === "stm" && "Scanning Tunneling (STM)"}
                  {mode === "afm" && "Atomic Force (AFM)"}
                  {mode === "tem" && "Transmission Electron (TEM)"}
                  {mode === "ebsd" && "Diffraction Backscatter (EBSD)"}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Microscopic Parameter Instruments */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="border border-cyan-800/80 bg-[#070e1a] rounded-lg p-4 space-y-3">
            <h3 className="text-xs font-semibold text-cyan-200 uppercase tracking-wider flex items-center gap-2">
              <Atom className="w-4 h-4 text-cyan-400" />
              Nanoscale Feature Inspector
            </h3>

            {selectedDefect ? (
              <div className="bg-[#030814] border border-cyan-900 rounded p-3 text-xs space-y-2">
                <div className="flex justify-between items-center border-b border-cyan-950 pb-1.5">
                  <span className="font-bold text-cyan-300">{selectedDefect.id}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase ${
                    selectedDefect.severity === "high" 
                      ? "bg-rose-950 text-rose-300 border border-rose-700" 
                      : "bg-cyan-950 text-cyan-300 border border-cyan-700"
                  }`}>
                    {selectedDefect.severity} priority
                  </span>
                </div>
                <div>
                  <span className="text-cyan-500 text-[10px] block">CLASSIFICATION:</span>
                  <span className="font-semibold text-cyan-100">{selectedDefect.type}</span>
                </div>
                <div className={`grid gap-2 text-[11px] ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
                  <div>
                    <span className="text-cyan-500 text-[10px] block">ESTIMATED RADIUS:</span>
                    <span>{selectedDefect.nanometers} nm</span>
                  </div>
                  <div>
                    <span className="text-cyan-500 text-[10px] block">CONFIDENCE:</span>
                    <span>{selectedDefect.confidence}%</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[#030814] border border-cyan-950/60 rounded p-4 text-center text-xs text-cyan-500/70">
                <Crosshair className="w-6 h-6 mx-auto mb-2 text-cyan-600 animate-pulse" />
                Click any numbered defect marker on the atomic canvas to view sub-angstrom telemetry.
              </div>
            )}
          </div>

          <div className="border border-cyan-800/80 bg-[#070e1a] rounded-lg p-4 space-y-4">
            <h3 className="text-xs font-semibold text-cyan-200 uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              Piezo Positioner Calibration
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Sample Bias Voltage (V_sample)</span>
                  <span className="font-bold text-cyan-200">{scanVoltage.toFixed(2)} V</span>
                </div>
                <input 
                  type="range" 
                  min="-2.5" 
                  max="2.5" 
                  step="0.05"
                  value={scanVoltage}
                  onChange={(e) => setScanVoltage(parseFloat(e.target.value))}
                  className="w-full accent-cyan-400 bg-cyan-950"
                />
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Tunneling Setpoint (I_tunnel)</span>
                  <span className="font-bold text-cyan-200">{tunnelingCurrent} pA</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="2000" 
                  step="25"
                  value={tunnelingCurrent}
                  onChange={(e) => setTunnelingCurrent(parseInt(e.target.value))}
                  className="w-full accent-cyan-400 bg-cyan-950"
                />
              </div>
            </div>
          </div>
        </aside>
      </main>
      </div>
      <ThemeEcosystemSuite slug="microscopic" />
    </div>
  );
};

export default MicroscopicNanometerPrecisionInterfaceWebsite;
