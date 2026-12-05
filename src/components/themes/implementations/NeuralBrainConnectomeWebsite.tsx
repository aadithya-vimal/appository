'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Brain, Activity, Zap, Cpu, Radio, Shield, Waves } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface BrainRegion {
  name: string;
  broadmannArea: string;
  thetaBandPower: string;
  firingRateHz: number;
  spikeEntropy: number;
  bciIntentDecode: string;
}

const CORTICAL_REGIONS: BrainRegion[] = [
  { name: 'Primary Motor Cortex (M1)', broadmannArea: 'BA4 (Precentral Gyrus)', thetaBandPower: '14.2 μV²', firingRateHz: 142, spikeEntropy: 0.88, bciIntentDecode: 'Right Index Flexion (98.4%)' },
  { name: 'Dorsolateral Prefrontal Cortex (DLPFC)', broadmannArea: 'BA9/46', thetaBandPower: '28.6 μV²', firingRateHz: 89, spikeEntropy: 0.94, bciIntentDecode: 'Working Memory Gate (Active)' },
  { name: 'Primary Somatosensory Cortex (S1)', broadmannArea: 'BA1/2/3 (Postcentral)', thetaBandPower: '18.1 μV²', firingRateHz: 110, spikeEntropy: 0.82, bciIntentDecode: 'Tactile Micro-stimulus Sensation' },
  { name: 'Posterior Parietal Cortex (PPC)', broadmannArea: 'BA7', thetaBandPower: '22.4 μV²', firingRateHz: 95, spikeEntropy: 0.91, bciIntentDecode: 'Spatial Coordinate Transform' },
];

export const NeuralBrainConnectomeWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeRegion, setActiveRegion] = useState<BrainRegion>(CORTICAL_REGIONS[0]);
  const [bandFilter, setBandFilter] = useState<string>('Gamma (30-80Hz)');

  return (
    <div className="relative min-h-screen bg-[#07050d] text-slate-200 font-sans selection:bg-purple-500 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="neural-brain" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#0e0a1b]/95 backdrop-blur border-b border-purple-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-950/80 hover:bg-purple-900 text-purple-300 text-xs font-semibold border border-purple-600/30 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-950/50">
                <Brain size={18} className="text-white" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  SYNAPSE CONNECTOME & HIGH-DENSITY BCI INTERFACE
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-700/50">
                    1024-Channel Utah Array
                  </span>
                </h1>
                <p className="text-[11px] text-purple-300/70">Real-time Cortical Spike Sorting, Neural Decoder & Tractography Mapping</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-purple-300 bg-purple-950/60 px-3 py-1 rounded border border-purple-600/40 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              BCI Latency: 4.2 ms
            </span>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Metric Overview */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#120e24] border border-purple-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Total Neural Units Isolated</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">1,024 Neurons</div>
            <div className="text-[10px] text-purple-400 mt-1">99.2% Spike Isolation SNR</div>
          </div>
          <div className="bg-[#120e24] border border-purple-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">BCI Intention Accuracy</div>
            <div className="text-2xl font-bold text-emerald-400 font-mono mt-1">98.4%</div>
            <div className="text-[10px] text-slate-400 mt-1">Kalman Filter + LSTM Decoder</div>
          </div>
          <div className="bg-[#120e24] border border-purple-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Synaptic Sampling Rate</div>
            <div className="text-2xl font-bold text-purple-300 font-mono mt-1">30.0 kHz</div>
            <div className="text-[10px] text-slate-400 mt-1">Ultra-low noise ASIC</div>
          </div>
          <div className="bg-[#120e24] border border-purple-900/40 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Gamma Phase-Locking (PLV)</div>
            <div className="text-2xl font-bold text-indigo-300 font-mono mt-1">0.76</div>
            <div className="text-[10px] text-emerald-400 mt-1">High Inter-regional Coherence</div>
          </div>
        </section>

        {/* Cortical Regions Table and Oscilloscope */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#120e24] border border-purple-900/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-purple-950 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Cortical Region Array & Spike Telemetry</h3>
                <p className="text-xs text-slate-400">Real-time action potential waveform clusters</p>
              </div>
            </div>

            <div className="space-y-3">
              {CORTICAL_REGIONS.map((region) => (
                <div
                  key={region.name}
                  onClick={() => setActiveRegion(region)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    activeRegion.name === region.name
                      ? 'bg-purple-950/60 border-purple-500 shadow-md shadow-purple-950/50'
                      : 'bg-[#0a0715] border-purple-950 text-slate-300 hover:border-purple-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-purple-200">{region.name}</span>
                    <span className="text-xs font-mono text-emerald-400">{region.bciIntentDecode}</span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-1">
                    Brodmann Area: <span className="text-purple-300">{region.broadmannArea}</span>
                  </div>
                  <div className="flex items-center gap-6 text-xs font-mono text-slate-400 mt-2 pt-2 border-t border-purple-950">
                    <span>Firing Rate: <strong className="text-white">{region.firingRateHz} Hz</strong></span>
                    <span>Power: <strong className="text-purple-300">{region.thetaBandPower}</strong></span>
                    <span>Entropy: <strong className="text-indigo-300">{region.spikeEntropy}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-time Oscilloscope Mock */}
          <div className="bg-[#120e24] border border-purple-900/40 rounded-xl p-5 space-y-4">
            <div className="border-b border-purple-950 pb-3">
              <span className="text-[10px] text-purple-400 uppercase font-mono font-bold">EEG Oscilloscope Channel</span>
              <h4 className="text-sm font-bold text-white mt-0.5">{activeRegion.name}</h4>
            </div>

            <div className="aspect-square bg-[#07050d] rounded-lg border border-purple-950 p-3 flex flex-col justify-between">
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Ch 04 (0-100 μV)</span>
                <span>Sweep: 50 ms/div</span>
              </div>

              {/* Synthetic Waveform SVG */}
              <svg className="w-full h-32 stroke-purple-400 fill-none" viewBox="0 0 200 60">
                <path
                  d="M 0,30 Q 10,10 20,30 T 40,30 T 60,5 T 70,55 T 80,30 T 100,30 T 120,15 T 140,45 T 160,30 T 180,20 T 200,30"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="flex justify-between text-[10px] text-purple-300 font-mono">
                <span>Mean Firing: {activeRegion.firingRateHz} Hz</span>
                <span>SNR: 18.4 dB</span>
              </div>
            </div>

            <div className="pt-2">
              <label className="text-xs text-slate-400 block mb-1 font-semibold">Frequency Band Isolation</label>
              <select
                value={bandFilter}
                onChange={(e) => setBandFilter(e.target.value)}
                className="w-full bg-[#0a0715] border border-purple-900/60 rounded-lg p-2 text-xs text-purple-200 focus:outline-none focus:border-purple-500"
              >
                <option>Delta (0.5 - 4 Hz)</option>
                <option>Theta (4 - 8 Hz)</option>
                <option>Alpha (8 - 12 Hz)</option>
                <option>Beta (12 - 30 Hz)</option>
                <option>Gamma (30 - 80 Hz)</option>
                <option>High-Gamma (80 - 200 Hz)</option>
              </select>
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="neural-brain" />
    </div>
  );
};

export default NeuralBrainConnectomeWebsite;
