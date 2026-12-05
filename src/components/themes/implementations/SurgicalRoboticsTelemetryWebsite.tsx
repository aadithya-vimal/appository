'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Crosshair, ShieldAlert, Cpu, Activity, Gauge, CheckCircle2, Sliders } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface RoboticArm {
  id: string;
  name: string;
  instrument: string;
  articulationDof: number;
  tissueImpedance: string;
  gripForceN: number;
  sterilizationCycles: number;
  status: 'Ready' | 'In Action' | 'Standby';
}

const ROBOTIC_ARMS: RoboticArm[] = [
  { id: 'ARM-1 (Left Master)', name: 'Micro-Bipolar Forceps', instrument: 'Fenestrated Endowrist 8mm', articulationDof: 7, tissueImpedance: '420 Ω (Healthy)', gripForceN: 4.8, sterilizationCycles: 14, status: 'In Action' },
  { id: 'ARM-2 (Camera Stream)', name: 'Stereo HD 3D Endoscope', instrument: '30° Oblique Robotic Laparoscope', articulationDof: 4, tissueImpedance: 'N/A Optical', gripForceN: 0, sterilizationCycles: 28, status: 'In Action' },
  { id: 'ARM-3 (Right Master)', name: 'Monopolar Curved Scissors', instrument: 'Hot Shears Thermal Cautery', articulationDof: 7, tissueImpedance: '180 Ω (Coagulation)', gripForceN: 8.2, sterilizationCycles: 9, status: 'In Action' },
  { id: 'ARM-4 (Auxiliary Retractor)', name: 'ProGrasp Organ Elevator', instrument: 'Atraumatic Serrated Jaw', articulationDof: 6, tissueImpedance: '510 Ω (Resting)', gripForceN: 12.0, sterilizationCycles: 22, status: 'Standby' },
];

export const SurgicalRoboticsTelemetryWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedArm, setSelectedArm] = useState<RoboticArm>(ROBOTIC_ARMS[0]);
  const [tremorFilterHz, setTremorFilterHz] = useState<number>(10);

  return (
    <div className="relative min-h-screen bg-[#0a0d14] text-slate-200 font-mono selection:bg-cyan-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="medical-instrument" isStandalone={isStandalone} />
      <div id="hero">
      <header className=" bg-[#0f1420] border-b border-cyan-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🦾</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  DAEDALUS-VII ROBOTIC SURGICAL TELEMETRY CONSOLE
                </h1>
                <p className="text-[10px] text-slate-400">Sub-Millimeter Haptic Tele-manipulation & Endowrist Articulation Monitor</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-emerald-950 text-emerald-400 px-3 py-1 rounded border border-emerald-700/50 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              SURGICAL SUITE ACTIVE (OR-04)
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Main Status Grid */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#121927] border border-cyan-900/40 p-4 rounded-xl">
            <div className="text-[10px] text-slate-400">Tremor Suppression</div>
            <div className="text-xl font-bold text-cyan-300 font-mono mt-1">6:1 Motion Scaling</div>
            <div className="text-[10px] text-emerald-400 mt-1">Filter Latency &lt; 2.1 ms</div>
          </div>
          <div className="bg-[#121927] border border-cyan-900/40 p-4 rounded-xl">
            <div className="text-[10px] text-slate-400">Cartesian Trajectory Accuracy</div>
            <div className="text-xl font-bold text-white font-mono mt-1">± 0.04 mm</div>
            <div className="text-[10px] text-slate-400 mt-1">Sub-cellular jitter gate</div>
          </div>
          <div className="bg-[#121927] border border-cyan-900/40 p-4 rounded-xl">
            <div className="text-[10px] text-slate-400">Optical 3D Feed</div>
            <div className="text-xl font-bold text-teal-300 font-mono mt-1">4K Stereo 60fps</div>
            <div className="text-[10px] text-slate-400 mt-1">HDR Fluorescent ICG Mode</div>
          </div>
          <div className="bg-[#121927] border border-cyan-900/40 p-4 rounded-xl">
            <div className="text-[10px] text-slate-400">Total System Autoclave Index</div>
            <div className="text-xl font-bold text-purple-300 font-mono mt-1">73 / 100 max</div>
            <div className="text-[10px] text-emerald-400 mt-1">All arms sterile verified</div>
          </div>
        </section>

        {/* Arms Table & Articulation HUD */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#121927] border border-cyan-900/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-cyan-950 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Robotic Manipulator Arm Array</h3>
                <p className="text-[10px] text-slate-400">Select an arm to monitor torque vectors and impedance telemetry</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {ROBOTIC_ARMS.map((arm) => (
                <div
                  key={arm.id}
                  onClick={() => setSelectedArm(arm)}
                  className={`p-3.5 rounded-lg border transition-all cursor-pointer ${
                    selectedArm.id === arm.id
                      ? 'bg-cyan-950/50 border-cyan-500 text-white'
                      : 'bg-[#0b101b] border-cyan-950/80 text-slate-300 hover:border-cyan-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-300">{arm.id}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      DoF: {arm.articulationDof} Axes
                    </span>
                  </div>
                  <div className="text-xs text-white font-bold mt-1">{arm.name}</div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                    <span>Instrument: {arm.instrument}</span>
                    <span className="font-mono text-cyan-400">Impedance: {arm.tissueImpedance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Tool Inspector */}
          <div className="bg-[#121927] border border-cyan-900/40 rounded-xl p-5 space-y-4">
            <div className="border-b border-cyan-950 pb-3">
              <span className="text-[10px] text-cyan-400 uppercase font-bold">Haptic Feedback Channel</span>
              <h4 className="text-sm font-bold text-white mt-0.5">{selectedArm.name}</h4>
            </div>

            <div className="space-y-3 text-[11px]">
              <div className="bg-[#0b101b] p-3 rounded border border-cyan-950 space-y-1">
                <div className="text-slate-400">Grip Force Exertion</div>
                <div className="text-base font-bold text-cyan-300 font-mono">{selectedArm.gripForceN} Newtons</div>
              </div>

              <div className="bg-[#0b101b] p-3 rounded border border-cyan-950 space-y-1">
                <div className="text-slate-400">Tissue Impedance Feedback</div>
                <div className="text-base font-bold text-emerald-400 font-mono">{selectedArm.tissueImpedance}</div>
              </div>

              <div className="bg-[#0b101b] p-3 rounded border border-cyan-950 space-y-1">
                <div className="text-slate-400">Sterilization Lifespan</div>
                <div className="text-base font-bold text-purple-300 font-mono">{selectedArm.sterilizationCycles} / 100 Cycles</div>
              </div>

              <div className="space-y-1 pt-2">
                <label className="text-slate-400 flex justify-between">
                  <span>Tremor Cutoff Filter</span>
                  <span className="text-cyan-400 font-bold">{tremorFilterHz} Hz</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="20"
                  value={tremorFilterHz}
                  onChange={(e) => setTremorFilterHz(parseInt(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="medical-instrument" />
    </div>
  );
};

export default SurgicalRoboticsTelemetryWebsite;
