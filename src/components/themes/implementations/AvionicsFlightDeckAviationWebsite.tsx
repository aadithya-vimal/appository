'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Compass, Gauge, Radio, Shield, Zap, AlertTriangle, ChevronUp } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const AvionicsFlightDeckAviationWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [autopilotEngaged, setAutopilotEngaged] = useState<boolean>(true);
  const [altitudeFt, setAltitudeFt] = useState<number>(38000);
  const [iasKnots, setIasKnots] = useState<number>(320);

  return (
    <div className="relative min-h-screen bg-[#05070a] text-[#00ffcc] font-mono selection:bg-[#00ffcc] selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="aviation" isStandalone={isStandalone} />
      <div id="hero">
      {/* Flight Deck Header */}
      <header className=" bg-[#080d14] border-b border-[#00ffcc]/30 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-[#00ffcc] font-bold border border-[#00ffcc]/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">✈️</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  HONEYWELL-COLLINS PRIMARY FLIGHT DISPLAY (PFD)
                </h1>
                <p className="text-[10px] text-slate-400">Glass Cockpit EFIS • Boeing 787 / A350 Flight Management System</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAutopilotEngaged(!autopilotEngaged)}
              className={`px-3 py-1 rounded font-bold border text-xs transition-colors ${
                autopilotEngaged
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                  : 'bg-red-950 text-red-300 border-red-500'
              }`}
            >
              {autopilotEngaged ? 'AP 1 ENGAGED (LNAV / VNAV)' : 'AP MANUAL FLIGHT'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Glass Cockpit Primary Instruments */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Flight Telemetry Status Bar */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#0a111a] border border-[#00ffcc]/30 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Calibrated Airspeed (IAS)</div>
            <div className="text-2xl font-bold text-[#00ffcc] font-mono">{iasKnots} KTS</div>
            <div className="text-[10px] text-slate-400">Mach 0.85 • Groundspeed: 495 KTS</div>
          </div>

          <div className="bg-[#0a111a] border border-[#00ffcc]/30 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Barometric Altitude (QNH)</div>
            <div className="text-2xl font-bold text-white font-mono">FL{altitudeFt / 100} ({altitudeFt} FT)</div>
            <div className="text-[10px] text-emerald-400">Vertical Speed: 0 FPM (Level Cruise)</div>
          </div>

          <div className="bg-[#0a111a] border border-[#00ffcc]/30 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">Magnetic Heading</div>
            <div className="text-2xl font-bold text-amber-300 font-mono">274° MAG</div>
            <div className="text-[10px] text-slate-400">Track: 271° • Drift: 3° Right</div>
          </div>

          <div className="bg-[#0a111a] border border-[#00ffcc]/30 p-4 rounded-xl space-y-1">
            <div className="text-[10px] text-slate-400">TCAS II & Transponder</div>
            <div className="text-2xl font-bold text-emerald-400 font-mono">SQK 7412</div>
            <div className="text-[10px] text-emerald-400">ADS-B In/Out Active • Clear of Traffic</div>
          </div>
        </section>

        {/* Primary Flight Display (PFD) HUD Representation */}
        <section className="bg-[#080d14] border border-[#00ffcc]/30 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#00ffcc]/20 pb-3 mb-4">
            <span className="font-bold text-white">ELECTRONIC ATTITUDE DIRECTOR INDICATOR (EADI)</span>
            <span className="font-mono text-[10px] text-slate-400">Roll: 0.0° • Pitch: +2.5° Nose Up</span>
          </div>

          {/* Artificial Horizon Mockup */}
          <div className="relative aspect-[21/9] bg-[#020407] border border-[#00ffcc]/40 rounded-xl flex items-center justify-center overflow-hidden">
            {/* Sky / Ground Division */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0e2a47] via-[#05111c] to-[#2b1808] opacity-60" />

            {/* Pitch Ladder Lines */}
            <svg className="absolute inset-0 w-full h-full stroke-[#00ffcc] fill-none" viewBox="0 0 400 200">
              <line x1="150" y1="70" x2="250" y2="70" strokeWidth="1" strokeDasharray="6,4" />
              <line x1="160" y1="85" x2="240" y2="85" strokeWidth="1" strokeDasharray="4,4" />
              <line x1="120" y1="100" x2="280" y2="100" strokeWidth="2" />
              <line x1="160" y1="115" x2="240" y2="115" strokeWidth="1" strokeDasharray="4,4" />
              <line x1="150" y1="130" x2="250" y2="130" strokeWidth="1" strokeDasharray="6,4" />

              {/* Aircraft Reference Crosshair Symbol */}
              <circle cx="200" cy="100" r="4" fill="#ffcc00" stroke="#ffcc00" />
              <line x1="170" y1="100" x2="190" y2="100" stroke="#ffcc00" strokeWidth="3" />
              <line x1="210" y1="100" x2="230" y2="100" stroke="#ffcc00" strokeWidth="3" />
            </svg>

            {/* Speed Tape (Left) */}
            <div className="absolute left-6 top-6 bottom-6 w-16 bg-[#040810]/80 border border-[#00ffcc]/40 p-2 flex flex-col justify-between font-mono text-[11px]">
              <div className="text-slate-500">340</div>
              <div className="text-slate-400">330</div>
              <div className="bg-[#00ffcc] text-black font-bold px-1 py-0.5 rounded text-center">{iasKnots}</div>
              <div className="text-slate-400">310</div>
              <div className="text-slate-500">300</div>
            </div>

            {/* Altitude Tape (Right) */}
            <div className="absolute right-6 top-6 bottom-6 w-20 bg-[#040810]/80 border border-[#00ffcc]/40 p-2 flex flex-col justify-between font-mono text-[11px] text-right">
              <div className="text-slate-500">38400</div>
              <div className="text-slate-400">38200</div>
              <div className="bg-[#00ffcc] text-black font-bold px-1 py-0.5 rounded text-center">{altitudeFt}</div>
              <div className="text-slate-400">37800</div>
              <div className="text-slate-500">37600</div>
            </div>
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="aviation" />
    </div>
  );
};

export default AvionicsFlightDeckAviationWebsite;
