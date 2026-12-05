'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Truck, Package, Anchor, AlertTriangle, CheckCircle2, TrendingUp, RefreshCw } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface LogisticsShipment {
  id: string;
  trackingCode: string;
  origin: string;
  destination: string;
  carrier: string;
  cargoType: string;
  status: 'In Transit' | 'Customs Clearance' | 'Delivered' | 'Port Delay';
  eta: string;
}

const SHIPMENTS: LogisticsShipment[] = [
  { id: 'shp-1', trackingCode: 'MSK-9824-HKG', origin: 'Port of Hong Kong', destination: 'Rotterdam Gateway', carrier: 'Maersk Triple-E', cargoType: 'Semiconductor Wafers', status: 'In Transit', eta: 'Oct 12, 14:00 CET' },
  { id: 'shp-2', trackingCode: 'CMA-1049-LAX', origin: 'Port of Long Beach', destination: 'Yokohama Terminal', carrier: 'CMA CGM Palais', cargoType: 'Lithium Battery Cells', status: 'Customs Clearance', eta: 'Oct 08, 08:30 JST' },
  { id: 'shp-3', trackingCode: 'HLG-4481-SIN', origin: 'Singapore Jurong Island', destination: 'Hamburg Eurogate', carrier: 'Hapag-Lloyd Express', cargoType: 'Industrial Robotics', status: 'Port Delay', eta: 'Oct 16, 18:00 CET' },
];

export const SupplyChainOperationsControlWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeStatus, setActiveStatus] = useState<string>('All');

  const filteredShipments =
    activeStatus === 'All' ? SHIPMENTS : SHIPMENTS.filter(s => s.status === activeStatus);

  return (
    <div className="relative min-h-screen bg-[#0B0F14] text-slate-200 font-sans selection:bg-amber-500 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="operations" isStandalone={isStandalone} />
      <div id="hero">
      {/* Operations Header */}
      <header className=" bg-[#0F141B] border-b border-slate-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold border border-amber-500/20 transition-colors"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xl">🚢</span>
              <div>
                <h1 className="text-sm font-bold tracking-wider text-white font-mono">
                  GLOBAL LOGISTICS OPERATIONS TOWER
                </h1>
                <p className="text-[10px] text-slate-400">Intermodal Freight Telemetry, Customs Clearance & Vessel Geotracking</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded border border-amber-500/30 font-bold font-mono">
              <Anchor size={13} /> 2,418 Active Containers
            </span>
          </div>
        </div>
      </header>

      {/* Main Operations Dashboard */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        {/* Operations Overview Hero */}
        <section className="bg-[#121822] rounded-xl p-6 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/30 font-mono">
                FLEET ON-TIME RATE: 97.4%
              </span>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Intermodal Supply Chain Control Mesh
              </h2>
              <p className="text-slate-400 text-xs">
                Real-time satellite AIS vessel telemetry, port congestion modeling, and automated dwell time mitigation.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-[#161E2C] p-3 rounded border border-slate-800 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block font-mono">VESSELS TRACKED</span>
                <span className="text-base font-bold text-white font-mono">482 Ships</span>
              </div>
              <div className="bg-[#161E2C] p-3 rounded border border-slate-800 text-center min-w-[110px]">
                <span className="text-[10px] text-slate-500 block font-mono">AVG PORT DWELL</span>
                <span className="text-base font-bold text-emerald-400 font-mono">18.4 Hrs</span>
              </div>
            </div>
          </div>
        </section>

        {/* Live Shipments Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Truck size={16} className="text-amber-400" /> Active Freight Consignments ({filteredShipments.length})
            </h3>
            <div className="flex gap-2">
              {['All', 'In Transit', 'Customs Clearance', 'Port Delay'].map(st => (
                <button
                  key={st}
                  onClick={() => setActiveStatus(st)}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                    activeStatus === st
                      ? 'bg-amber-500 text-black'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredShipments.map(shp => (
              <div
                key={shp.id}
                className="bg-[#121822] p-4 rounded-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono">
                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                        shp.status === 'In Transit'
                          ? 'bg-blue-950 text-blue-400 border border-blue-500/30'
                          : shp.status === 'Port Delay'
                          ? 'bg-rose-950 text-rose-400 border border-rose-500/30'
                          : 'bg-amber-950 text-amber-400'
                      }`}
                    >
                      {shp.status}
                    </span>
                    <span className="text-white font-bold">{shp.trackingCode}</span>
                    <span className="text-slate-500">[{shp.carrier}]</span>
                  </div>
                  <h4 className="text-slate-200 font-bold mt-1 text-sm">{shp.cargoType}</h4>
                  <p className="text-slate-400 text-[11px] mt-0.5 font-mono">
                    Routing: {shp.origin} ➔ {shp.destination}
                  </p>
                </div>

                <div className="text-right font-mono">
                  <span className="text-slate-500 block text-[10px]">PROJECTED ETA</span>
                  <span className="text-amber-400 font-bold">{shp.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="operations" footerNote={"Global Logistics Operations Control Tower • Port Maritime Protocol • Theme: Operations"} />
    </div>
  );
};
