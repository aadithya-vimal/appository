'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Atom, Play, Pause, RotateCcw, Activity, Layers, Sliders, Database, Sparkles } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SimulationTrajectory {
  name: string;
  forceField: string;
  timestepFs: string;
  totalAtoms: number;
  energyKcalMol: string;
  rmsdAngstrom: number;
  bindingAffinityG: string;
}

const TRAJECTORIES: SimulationTrajectory[] = [
  { name: 'SARS-CoV-2 Spike Glycoprotein (RBD-ACE2 Complex)', forceField: 'CHARMM36m + TIP3P Water', timestepFs: '2.0 fs', totalAtoms: 248900, energyKcalMol: '-48,210.4', rmsdAngstrom: 1.42, bindingAffinityG: '-12.8 kcal/mol' },
  { name: 'KRAS G12D with Small Molecule Allosteric Inhibitor', forceField: 'AMBER ff19SB + OPC3', timestepFs: '2.0 fs', totalAtoms: 64200, energyKcalMol: '-14,890.1', rmsdAngstrom: 0.98, bindingAffinityG: '-9.4 kcal/mol' },
  { name: 'Voltage-Gated Sodium Channel NaV1.7 Pore Inactivation', forceField: 'GROMOS 54A7', timestepFs: '1.5 fs', totalAtoms: 310500, energyKcalMol: '-72,400.8', rmsdAngstrom: 2.15, bindingAffinityG: '-14.1 kcal/mol' },
];

export const MolecularDynamicsSimulationWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedSim, setSelectedSim] = useState<SimulationTrajectory>(TRAJECTORIES[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [temperatureKelvin, setTemperatureKelvin] = useState<number>(310);
  const [pressureBar, setPressureBar] = useState<number>(1.013);

  return (
    <div className="relative min-h-screen bg-[#05090e] text-slate-200 font-mono selection:bg-emerald-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="molecular" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#09111c] border-b border-emerald-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold border border-emerald-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">⚛️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  GROMACS-X VOLUMETRIC MOLECULAR DYNAMICS ENGINE
                </h1>
                <p className="text-[10px] text-slate-400">All-Atom Explicit Solvent NPT Ensemble & Free Energy Perturbation (FEP)</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-emerald-950 text-emerald-400 px-3 py-1 rounded border border-emerald-600/40 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              GPU CUDA Core Acceleration: 184 ns/day
            </span>
          </div>
        </div>
      </header>

      {/* Main View */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Trajectory Simulation Viewport */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#09121d] border border-emerald-900/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-950 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">{selectedSim.name}</h3>
                <span className="text-[10px] text-emerald-400">Force Field: {selectedSim.forceField} • Timestep: {selectedSim.timestepFs}</span>
              </div>
              <span className="bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 text-[11px] font-bold">
                RMSD: {selectedSim.rmsdAngstrom} Å
              </span>
            </div>

            {/* Simulated 3D Atomic Trajectory Canvas */}
            <div className="relative aspect-video bg-[#020509] border border-emerald-950 rounded-lg flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.1)_0%,_transparent_75%)] pointer-events-none" />

              <div className="relative z-10 text-center space-y-3">
                <Atom size={64} className={`mx-auto text-emerald-400/80 ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '12s' }} />
                <div className="text-xs font-bold text-white">NPT Thermostat (Nosé–Hoover): {temperatureKelvin} K</div>
                <div className="text-[10px] text-slate-400">Total System Atoms: {selectedSim.totalAtoms.toLocaleString()} • Pressure: {pressureBar} bar</div>
                <div className="text-[11px] text-emerald-300 font-bold">ΔG Binding Affinity: {selectedSim.bindingAffinityG}</div>
              </div>

              {/* HUD Coordinates */}
              <div className="absolute top-3 left-3 text-[10px] text-slate-500 space-y-0.5">
                <div>Box Dimension: 11.2 x 11.2 x 11.2 nm³</div>
                <div>Cutoff Radius (PME): 1.2 nm</div>
                <div>Solvent: Explicit TIP3P (28,410 Water Mol)</div>
              </div>

              <div className="absolute bottom-3 right-3 text-[10px] text-emerald-400/80 font-mono">
                Frame: 4,820 / 10,000 (48.2 ns)
              </div>
            </div>

            {/* Playback & Thermostat Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#050c14] p-3 rounded-lg border border-emerald-950">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold flex items-center gap-1.5"
                >
                  {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                  {isPlaying ? 'Pause MD' : 'Resume MD'}
                </button>
                <button
                  onClick={() => setTemperatureKelvin(310)}
                  className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1"
                >
                  <RotateCcw size={13} /> Reset Thermostat
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Temp:</span>
                  <input
                    type="range"
                    min="270"
                    max="370"
                    value={temperatureKelvin}
                    onChange={(e) => setTemperatureKelvin(parseInt(e.target.value))}
                    className="accent-emerald-500 w-24"
                  />
                  <span className="font-bold text-emerald-400">{temperatureKelvin} K</span>
                </div>
              </div>
            </div>
          </div>

          {/* Complex Trajectory Selector */}
          <div className="bg-[#09121d] border border-emerald-900/40 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers size={14} className="text-emerald-400" /> Active Molecular Systems
            </h3>

            <div className="space-y-2.5">
              {TRAJECTORIES.map((traj) => (
                <div
                  key={traj.name}
                  onClick={() => setSelectedSim(traj)}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    selectedSim.name === traj.name
                      ? 'bg-emerald-950/60 border-emerald-500 text-white'
                      : 'bg-[#060c14] border-emerald-950 text-slate-400 hover:border-emerald-800'
                  }`}
                >
                  <div className="text-xs text-white font-bold leading-snug">{traj.name}</div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                    <span className="font-mono text-emerald-400">{traj.totalAtoms.toLocaleString()} Atoms</span>
                    <span className="font-bold text-teal-300">RMSD: {traj.rmsdAngstrom} Å</span>
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">{traj.forceField}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="molecular" />
    </div>
  );
};

export default MolecularDynamicsSimulationWebsite;
