'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Atom, Sparkles, Activity, ShieldCheck, Layers, Gauge } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CollisionEvent {
  eventId: string;
  energyTev: string;
  luminosity: string;
  decayChannel: string;
  higgsConfidence: string;
}

const EVENTS: CollisionEvent[] = [
  { eventId: 'LHC-RUN3-994102', energyTev: '13.6 TeV', luminosity: '2.1e34 cm⁻²s⁻¹', decayChannel: 'H ➔ γγ (Di-Photon Peak)', higgsConfidence: '7.8σ Standard Deviation' },
  { eventId: 'LHC-RUN3-994103', energyTev: '13.6 TeV', luminosity: '2.1e34 cm⁻²s⁻¹', decayChannel: 'H ➔ ZZ* ➔ 4l (Golden Channel)', higgsConfidence: '8.4σ Standard Deviation' },
  { eventId: 'LHC-RUN3-994104', energyTev: '13.6 TeV', luminosity: '2.1e34 cm⁻²s⁻¹', decayChannel: 'W+W- Top Quark Pair Vector Boson', higgsConfidence: '6.2σ Standard Deviation' },
];

export const HighEnergyParticleScientificLabWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  return (
    <div className="relative min-h-screen bg-[#05060A] text-slate-200 font-mono selection:bg-purple-500 selection:text-white text-xs overflow-x-clip">
      <ThemeNavbar slug="scientific" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className=" bg-[#090C14] border-b border-purple-900/40 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-purple-400 font-bold border border-purple-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">⚛️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  CERN LARGE HADRON COLLIDER CMS DETECTOR
                </h1>
                <p className="text-[10px] text-slate-500">Proton-Proton 13.6 TeV Beam Collision Telemetry & Calorimeter Grid</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-purple-400 bg-purple-950/60 px-2.5 py-1 rounded border border-purple-500/30 font-bold flex items-center gap-1">
              <Atom size={13} className="animate-spin" style={{ animationDuration: '8s' }} /> Beams Stable: 13.6 TeV
            </span>
          </div>
        </div>
      </header>

      {/* Main Particle Physics View */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="bg-[#0A0D18] rounded-xl p-6 border border-purple-900/40 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-purple-400 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/30">
                MAGNETIC FIELD: 3.8 TESLA SUPERCONDUCTING SOLENOID
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                High-Luminosity Collision Event Matrix
              </h2>
              <p className="text-slate-400 text-xs">
                Silicon pixel tracker reconstruction, crystal electromagnetic calorimeter (ECAL) energy deposition.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#0F1424] p-3 rounded border border-purple-900/40 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">INTEGRATED LUM</span>
                <span className="text-base font-bold text-purple-300">148.4 fb⁻¹</span>
              </div>
              <div className="bg-[#0F1424] p-3 rounded border border-purple-900/40 text-center min-w-[100px]">
                <span className="text-[10px] text-slate-500 block">TRIGGER RATE</span>
                <span className="text-base font-bold text-emerald-400">40 MHz L1</span>
              </div>
            </div>
          </div>
        </section>

        {/* Collision Events Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity size={16} className="text-purple-400" /> Recorded High-Significance Events ({EVENTS.length})
            </h3>
            <span className="text-slate-500">Tier-0 Worldwide LHC Computing Grid (WLCG) Distributed</span>
          </div>

          <div className="space-y-3">
            {EVENTS.map(ev => (
              <div
                key={ev.eventId}
                className="bg-[#0A0D18] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-purple-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm">{ev.eventId}</h4>
                    <span className="text-purple-400 text-[11px]">[{ev.decayChannel}]</span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">
                    Center of Mass: <strong className="text-slate-200">{ev.energyTev}</strong> • Instantaneous L: {ev.luminosity}
                  </p>
                </div>

                <div className="text-right">
                  <span className="px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-500/30 font-bold">
                    {ev.higgsConfidence}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="scientific" footerNote={"CERN European Organization for Nuclear Research • CMS Collaboration • Theme: Scientific"} />
    </div>
  );
};
