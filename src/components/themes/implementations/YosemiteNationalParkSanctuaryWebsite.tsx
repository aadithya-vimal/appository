'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Trees, ShieldAlert, Mountain, AlertTriangle, CheckCircle, Compass, Sun, MapPin } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface TrailStatus {
  name: string;
  distance: string;
  elevationGain: string;
  condition: 'Open & Clear' | 'Caution: Icy Switchbacks' | 'Wilderness Permit Required';
  bearActivity: 'Normal' | 'High Activity (Bear Canister Mandatory)';
}

const TRAILS: TrailStatus[] = [
  { name: 'Half Dome Cables Route via Mist Trail', distance: '14.2 Miles RT', elevationGain: '4,800 ft', condition: 'Wilderness Permit Required', bearActivity: 'High Activity (Bear Canister Mandatory)' },
  { name: 'Upper Yosemite Falls & Yosemite Point', distance: '7.2 Miles RT', elevationGain: '2,700 ft', condition: 'Open & Clear', bearActivity: 'Normal' },
  { name: 'Clouds Rest from Tenaya Lake', distance: '12.4 Miles RT', elevationGain: '2,050 ft', condition: 'Caution: Icy Switchbacks', bearActivity: 'Normal' },
];

export const YosemiteNationalParkSanctuaryWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedTrail, setSelectedTrail] = useState<TrailStatus>(TRAILS[0]);

  return (
    <div className="relative min-h-screen bg-[#11140e] text-slate-100 font-sans selection:bg-amber-600 selection:text-white overflow-x-clip">
      <ThemeNavbar slug="national-park" isStandalone={isStandalone} />
      <div id="hero">
      {/* NPS Ranger Brown Top Bar */}
      <div className="bg-[#241c12] border-b border-[#3b2e1e] text-[#d4c3aa] text-xs px-6 py-2 flex items-center justify-between font-medium">
        <div className="flex items-center gap-4">
          <span>National Park Service • U.S. Department of the Interior</span>
          <span className="hidden md:inline">|</span>
          <span className="hidden md:inline text-amber-300">Sierra Nevada Ecosystem • California</span>
        </div>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="hover:underline cursor-pointer">Wilderness Permits</span>
          <span>•</span>
          <span className="hover:underline cursor-pointer">Live Webcams</span>
        </div>
      </div>

      {/* Main Ranger Header */}
      <header className=" bg-[#191f14]/95 backdrop-blur border-b border-[#36422b] px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#252f1e] hover:bg-[#323f29] text-[#a9d984] text-xs font-semibold border border-[#48593a] transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#2d3a24] border border-[#526941] flex items-center justify-center text-[#a9d984] shadow-md">
                <Trees size={20} />
              </div>
              <div>
                <h1 className="text-base font-serif font-bold text-white tracking-tight flex items-center gap-2">
                  YOSEMITE NATIONAL PARK & WILDERNESS SANCTUARY
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/50">
                    Est. 1890
                  </span>
                </h1>
                <p className="text-xs text-[#a4b895]">Glacial Valleys, Giant Sequoias & Granite Monoliths</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="bg-[#252f1e] text-[#a9d984] px-3 py-1.5 rounded border border-[#48593a] font-semibold flex items-center gap-1.5">
              <ShieldAlert size={14} className="text-amber-400" /> Bear Aware Active
            </span>
          </div>
        </div>
      </header>

      {/* Main National Park Dashboard */}
      <main className="max-w-6xl mx-auto px-8 py-8 space-y-8">
        <section className="bg-gradient-to-r from-[#202b18] via-[#1a2314] to-[#12180e] border border-[#3c4e2e] rounded-2xl p-8 space-y-4 shadow-xl">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-[#a9d984] bg-[#2d3a24] px-3 py-1 rounded-full border border-[#526941] inline-block">
              Daily Wilderness Conditions Report
            </span>
            <h2 className="text-3xl font-serif font-bold text-white leading-tight">
              Preserving America&apos;s Sacred Granite Cathedrals
            </h2>
            <p className="text-sm text-[#ccd9c1] leading-relaxed">
              From the vertical 3,000-foot prow of El Capitan to the mist-shrouded waterfalls of Yosemite Valley, explore 748,000 acres of protected wilderness.
            </p>
          </div>
        </section>

        {/* Trail Status Matrix */}
        <section className="space-y-4">
          <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
            <Mountain size={18} className="text-[#a9d984]" /> Backcountry Trails & Permit Quota Status
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAILS.map((trail) => (
              <div
                key={trail.name}
                onClick={() => setSelectedTrail(trail)}
                className={`p-6 rounded-xl border transition-all cursor-pointer space-y-3 flex flex-col justify-between ${
                  selectedTrail.name === trail.name
                    ? 'bg-[#232d1c] border-[#a9d984] text-white shadow-lg'
                    : 'bg-[#151b11] border-[#2c3822] text-[#ccd9c1] hover:border-[#485a38]'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#a9d984]">{trail.distance}</span>
                    <span className="text-slate-400 font-mono">▲ {trail.elevationGain}</span>
                  </div>
                  <h4 className="text-base font-serif font-bold text-white">{trail.name}</h4>
                  <div className="text-xs text-amber-300 font-semibold">{trail.condition}</div>
                </div>

                <div className="pt-3 border-t border-[#2c3822] text-xs text-[#a4b895]">
                  🐻 {trail.bearActivity}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="national-park" />
    </div>
  );
};

export default YosemiteNationalParkSanctuaryWebsite;
