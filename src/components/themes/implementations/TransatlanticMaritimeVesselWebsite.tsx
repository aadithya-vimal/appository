'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Anchor, Compass, Waves, Navigation, Shield, Wind, Ship } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MaritimeVessel {
  mmsi: string;
  name: string;
  type: string;
  dwtTonnage: number;
  currentKts: number;
  courseDeg: number;
  originPort: string;
  destPort: string;
  eta: string;
}

const FLEET: MaritimeVessel[] = [
  { mmsi: '211849000', name: 'MV Atlantic Pioneer (Triple-E Ultra Large)', type: 'Container Carrier (24,000 TEU)', dwtTonnage: 228000, currentKts: 19.4, courseDeg: 268, originPort: 'Rotterdam (NLD)', destPort: 'New York (USA)', eta: 'Sep 08, 14:00 UTC' },
  { mmsi: '636019440', name: 'Polaris Arctic Gas (Ice-Class LNG)', type: 'Membrane LNG Carrier (174,000 m³)', dwtTonnage: 98500, currentKts: 16.8, courseDeg: 142, originPort: 'Hammerfest (NOR)', destPort: 'Zeebrugge (BEL)', eta: 'Tomorrow 08:30 UTC' },
  { mmsi: '352002100', name: 'Nordic Osprey (Panamax Bulk)', type: 'Gearless Dry Bulk Carrier', dwtTonnage: 82000, currentKts: 13.2, courseDeg: 310, originPort: 'Santos (BRA)', destPort: 'Liverpool (GBR)', eta: 'Sep 12, 19:00 UTC' },
];

export const TransatlanticMaritimeVesselWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedVessel, setSelectedVessel] = useState<MaritimeVessel>(FLEET[0]);

  return (
    <div className="relative min-h-screen bg-[#070e17] text-slate-200 font-mono selection:bg-cyan-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="maritime" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top AIS Tracking Header */}
      <header className=" bg-[#0c1726] border-b border-cyan-900/40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold border border-cyan-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">⚓</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white">
                  OCEANIC SATELLITE AIS MARITIME VESSEL FLEET TRACKER
                </h1>
                <p className="text-[10px] text-slate-400">Class-A Transponder Feed • North Atlantic Shipping Lanes & Sea State</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-cyan-950 text-cyan-300 px-3 py-1 rounded border border-cyan-600/40 font-bold flex items-center gap-1.5">
              <Waves size={13} className="text-cyan-400" /> Beaufort Force 4 (Moderate Breeze)
            </span>
          </div>
        </div>
      </header>

      {/* Main Maritime Dashboard */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Selected Vessel Telemetry */}
        <section className="bg-[#0f1d30] border border-cyan-900/40 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyan-950 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-700/50 font-bold">
                  MMSI: {selectedVessel.mmsi}
                </span>
                <span className="text-slate-400">{selectedVessel.type}</span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">{selectedVessel.name}</h2>
            </div>

            <div className="text-right">
              <div className="text-[10px] text-slate-400">Voyage: {selectedVessel.originPort} ➔ {selectedVessel.destPort}</div>
              <div className="text-sm font-bold text-emerald-400 mt-0.5">ETA: {selectedVessel.eta}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="bg-[#08101a] p-3 rounded-lg border border-cyan-950">
              <div className="text-slate-400 text-[10px]">Speed Over Ground (SOG)</div>
              <div className="text-base font-bold text-cyan-300 mt-0.5">{selectedVessel.currentKts} Knots</div>
            </div>
            <div className="bg-[#08101a] p-3 rounded-lg border border-cyan-950">
              <div className="text-slate-400 text-[10px]">Course Over Ground (COG)</div>
              <div className="text-base font-bold text-amber-300 mt-0.5">{selectedVessel.courseDeg}° True</div>
            </div>
            <div className="bg-[#08101a] p-3 rounded-lg border border-cyan-950">
              <div className="text-slate-400 text-[10px]">Deadweight Tonnage (DWT)</div>
              <div className="text-base font-bold text-white mt-0.5">{selectedVessel.dwtTonnage.toLocaleString()} MT</div>
            </div>
            <div className="bg-[#08101a] p-3 rounded-lg border border-cyan-950">
              <div className="text-slate-400 text-[10px]">Propulsion Status</div>
              <div className="text-base font-bold text-emerald-400 mt-0.5">Underway Using Engine</div>
            </div>
          </div>
        </section>

        {/* Fleet List */}
        <section className="bg-[#0f1d30] border border-cyan-900/40 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Ship size={15} className="text-cyan-400" /> Live North Atlantic Fleet Vessels
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {FLEET.map((v) => (
              <div
                key={v.mmsi}
                onClick={() => setSelectedVessel(v)}
                className={`p-4 rounded-lg border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  selectedVessel.mmsi === v.mmsi
                    ? 'bg-[#152740] border-cyan-500 text-white shadow-md'
                    : 'bg-[#08101a] border-cyan-950 text-slate-400 hover:border-cyan-800'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{v.name}</span>
                    <span className="text-[10px] text-cyan-400 font-mono">[{v.type}]</span>
                  </div>
                  <div className="text-[11px] text-slate-400">{v.originPort} ➔ {v.destPort}</div>
                </div>

                <div className="flex items-center gap-6 text-xs font-mono">
                  <div>
                    <span className="text-slate-500">Speed: </span>
                    <strong className="text-cyan-300">{v.currentKts} kts</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Course: </span>
                    <strong className="text-amber-300">{v.courseDeg}°</strong>
                  </div>
                  <span className="text-emerald-400 font-bold">{v.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="maritime" />
    </div>
  );
};

export default TransatlanticMaritimeVesselWebsite;
