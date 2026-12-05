'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Radio, Compass, Sparkles, Activity, Globe, Disc, Satellite } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface PulsarTarget {
  designation: string;
  constellation: string;
  periodMs: string;
  dispersionMeasure: string;
  fluxDensity: string;
  snr: string;
}

const PULSARS: PulsarTarget[] = [
  { designation: 'PSR B1919+21', constellation: 'Vulpecula', periodMs: '1337.30 ms', dispersionMeasure: '12.43 pc/cm³', fluxDensity: '48.2 mJy', snr: '84.2σ' },
  { designation: 'PSR J0437-4715', constellation: 'Pictor', periodMs: '5.757 ms', dispersionMeasure: '2.64 pc/cm³', fluxDensity: '120.5 mJy', snr: '210.4σ' },
  { designation: 'PSR B0531+21 (Crab)', constellation: 'Taurus', periodMs: '33.08 ms', dispersionMeasure: '56.77 pc/cm³', fluxDensity: '840.0 mJy', snr: '490.8σ' },
];

export const AstrophysicsRadioTelescopeDashboardWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeArrayBand, setActiveArrayBand] = useState<'L-Band (1.4 GHz)' | 'C-Band (5.0 GHz)' | 'X-Band (8.4 GHz)'>('L-Band (1.4 GHz)');

  return (
    <div className="relative min-h-screen bg-[#05070C] text-slate-200 font-mono selection:bg-cyan-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="scientific-dashboard" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#090D17] border-b border-cyan-900/40 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🔭</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  ALMA INTERFEROMETER OBSERVATORY
                </h1>
                <p className="text-[10px] text-slate-400">Atacama Large Millimeter Array • Real-Time Spectroscopy</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-500/30 font-bold flex items-center gap-1">
              <Satellite size={13} className="animate-spin" style={{ animationDuration: '12s' }} /> 64 Antennas Phased
            </span>
          </div>
        </div>
      </header>

      {/* Main Telescope Scientific Suite */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Telescope State Banner */}
        <section className="bg-[#0B101E] rounded-xl p-6 border border-cyan-900/40 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/30">
                ACTIVE RECEIVER: {activeArrayBand}
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Deep-Sky Pulsar Timing & Spectrometry
              </h2>
              <p className="text-slate-400 text-xs">
                Hydrogen line (21cm / 1420.4 MHz) baseline synthesis with atomic hydrogen gas cloud mapping.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#0F162A] p-3 rounded border border-cyan-900/40 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">SYSTEM TEMP (Tsys)</span>
                <span className="text-base font-bold text-cyan-300">18.4 K</span>
              </div>
              <div className="bg-[#0F162A] p-3 rounded border border-cyan-900/40 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">ELEVATION</span>
                <span className="text-base font-bold text-emerald-400">5,050m ASL</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pulsar Catalog Feed */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Radio size={16} className="text-cyan-400" /> Active Interferometer Targets ({PULSARS.length})
            </h3>
            <span className="text-slate-500">Atomic Clock GPS Disciplined (Rubidium 10MHz)</span>
          </div>

          <div className="space-y-3">
            {PULSARS.map(p => (
              <div
                key={p.designation}
                className="bg-[#0B101E] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-cyan-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm">{p.designation}</h4>
                    <span className="text-slate-400 text-[11px]">[{p.constellation}]</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Period: <strong className="text-cyan-300">{p.periodMs}</strong> • DM: <strong className="text-slate-200">{p.dispersionMeasure}</strong> • Flux: {p.fluxDensity}
                  </p>
                </div>

                <div className="text-right">
                  <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-bold">
                    SNR: {p.snr}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="scientific-dashboard" footerNote={"Atacama Radio Astronomy Consortium • ESO / NAOJ / NRAO • Theme: Scientific Dashboard"} />
    </div>
  );
};
