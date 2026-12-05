'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Compass, Wind, Snowflake, Thermometer, ShieldAlert, Radio, BatteryCharging } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface SubglacialTelemetry {
  boreholeId: string;
  depthMeters: number;
  iceTempC: number;
  pressureBar: number;
  status: string;
}

const BOREHOLES: SubglacialTelemetry[] = [
  { boreholeId: 'BH-VOSTOK-01', depthMeters: 3768, iceTempC: -3.2, pressureBar: 350, status: 'Active Lake Water Sampling' },
  { boreholeId: 'BH-DOME-C-04', depthMeters: 3270, iceTempC: -52.4, pressureBar: 290, status: 'Continuous 1.5Ma Core Extraction' },
  { boreholeId: 'BH-AMUNDSEN-09', depthMeters: 2800, iceTempC: -48.1, pressureBar: 245, status: 'Seismic Bedrock Acoustic Array' },
];

export const AntarcticPolarExpeditionWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedBorehole, setSelectedBorehole] = useState<SubglacialTelemetry>(BOREHOLES[0]);

  return (
    <div className="relative min-h-screen bg-[#040914] text-slate-100 font-mono selection:bg-cyan-400 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="expedition" isStandalone={isStandalone} />
      <div id="hero">
      {/* Polar Banner */}
      <header className=" bg-[#081224] border-b border-cyan-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">❄️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  AMUNDSEN-SCOTT SOUTH POLE EXPEDITION TELEMETRY
                </h1>
                <p className="text-[10px] text-slate-400">Station 90°00&apos;00&quot;S • Antarctic Ice Sheet Deep Core Drilling</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-cyan-950 text-cyan-300 px-3 py-1 rounded border border-cyan-600/40 font-bold flex items-center gap-1.5">
              <Radio size={13} className="text-cyan-400 animate-pulse" />
              Iridium Sat-Link Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Meteorological & Scientific Grid */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Environment Telemetry */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#0b1830] border border-cyan-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400 flex items-center gap-1">
              <Thermometer size={12} className="text-cyan-400" /> Surface Ambient Temperature
            </div>
            <div className="text-2xl font-bold text-cyan-300 font-mono">-58.4 °C</div>
            <div className="text-[10px] text-slate-400">Wind Chill: -74.2 °C</div>
          </div>

          <div className="bg-[#0b1830] border border-cyan-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400 flex items-center gap-1">
              <Wind size={12} className="text-cyan-400" /> Katabatic Gale Force
            </div>
            <div className="text-2xl font-bold text-white font-mono">48.2 Knots</div>
            <div className="text-[10px] text-amber-400">Blizzard Warning Tier 2</div>
          </div>

          <div className="bg-[#0b1830] border border-cyan-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400 flex items-center gap-1">
              <Snowflake size={12} className="text-cyan-400" /> Ice Sheet Elevation
            </div>
            <div className="text-2xl font-bold text-cyan-300 font-mono">2,835 m AMSL</div>
            <div className="text-[10px] text-slate-400">Barometric: 680 hPa</div>
          </div>

          <div className="bg-[#0b1830] border border-cyan-900/40 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400 flex items-center gap-1">
              <BatteryCharging size={12} className="text-cyan-400" /> Generator Diesel Reserve
            </div>
            <div className="text-2xl font-bold text-emerald-400 font-mono">92.4% Full</div>
            <div className="text-[10px] text-emerald-400">180 Days Autonomous Power</div>
          </div>
        </section>

        {/* Borehole Telemetry & Core Drilling Station */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-[#0b1830] border border-cyan-900/40 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-cyan-950 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Subglacial Ice Core Drilling Systems</h3>
                <p className="text-[10px] text-slate-400">Continuous paleoclimate greenhouse gas record extraction</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {BOREHOLES.map((bh) => (
                <div
                  key={bh.boreholeId}
                  onClick={() => setSelectedBorehole(bh)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer ${
                    selectedBorehole.boreholeId === bh.boreholeId
                      ? 'bg-cyan-950/60 border-cyan-500 text-white'
                      : 'bg-[#060e1c] border-cyan-950 text-slate-400 hover:border-cyan-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-300">{bh.boreholeId}</span>
                    <span className="text-emerald-400 font-mono">{bh.depthMeters} m Depth</span>
                  </div>
                  <div className="text-xs text-white font-semibold mt-1">{bh.status}</div>
                  <div className="flex items-center gap-4 text-[10px] text-slate-500 mt-2 font-mono">
                    <span>Ice Temp: {bh.iceTempC} °C</span>
                    <span>Hydrostatic Pressure: {bh.pressureBar} bar</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Drill Assembly Status */}
          <div className="bg-[#0b1830] border border-cyan-900/40 rounded-xl p-5 space-y-4">
            <div className="border-b border-cyan-950 pb-3">
              <span className="text-[10px] text-cyan-400 uppercase font-bold">Hot-Water Drill Telemetry</span>
              <h4 className="text-sm font-bold text-white mt-0.5">{selectedBorehole.boreholeId}</h4>
            </div>

            <div className="space-y-3 text-[11px]">
              <div className="bg-[#060e1c] p-3 rounded border border-cyan-950 space-y-1">
                <div className="text-slate-400">Penetration Rate</div>
                <div className="text-base font-bold text-cyan-300 font-mono">1.8 meters / hour</div>
              </div>

              <div className="bg-[#060e1c] p-3 rounded border border-cyan-950 space-y-1">
                <div className="text-slate-400">Drill Head Fluid Temp</div>
                <div className="text-base font-bold text-amber-300 font-mono">+88.5 °C (Pressurized)</div>
              </div>

              <div className="bg-[#060e1c] p-3 rounded border border-cyan-950 space-y-1">
                <div className="text-slate-400">Estimated Bedrock Distance</div>
                <div className="text-base font-bold text-white font-mono">
                  {3800 - selectedBorehole.depthMeters} meters remaining
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="expedition" />
    </div>
  );
};

export default AntarcticPolarExpeditionWebsite;
