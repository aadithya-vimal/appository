'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Flashlight, ShieldAlert, AlertTriangle, Terminal, Camera, MapPin, EyeOff } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface InfiltrationSite {
  code: string;
  name: string;
  structureType: string;
  accessPoint: string;
  securityRisk: 'Level 1 (Abandoned)' | 'Level 2 (Active Patrols)' | 'Level 3 (High Voltage / Flood Risk)';
  gearRequired: string;
}

const LOCATIONS: InfiltrationSite[] = [
  { code: 'SITE-09', name: 'Decommissioned Metro Transit Pneumatic Sub-Station', structureType: '1930s Heavy Concrete Vault', accessPoint: 'North ventilation grate behind dry dock warehouse', securityRisk: 'Level 2 (Active Patrols)', gearRequired: 'Respirator (P100), Red Headlamp, 4-Way Utility Key' },
  { code: 'SITE-14', name: 'Industrial Grain Silo Elevator & Brutalist Rooftop', structureType: 'Reinforced Slipform Concrete', accessPoint: 'External caged ladder via rail spur siding', securityRisk: 'Level 1 (Abandoned)', gearRequired: 'Heavy Gloves, Harness, 50m Static Rope' },
  { code: 'SITE-22', name: 'Subterranean Storm Drainage Culvert & Overflow Canal', structureType: 'Monolithic Brick Arch / Concrete Flume', accessPoint: 'Canal sluice gate outflow at low tide', securityRisk: 'Level 3 (High Voltage / Flood Risk)', gearRequired: 'Chest Waders, Gas Monitor (H2S/CO), Flash Flooding Radio' },
];

export const BrutalistSubterraneanUrbanExplorerWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [selectedSite, setSelectedSite] = useState<InfiltrationSite>(LOCATIONS[0]);

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-[#e0e0e0] font-mono selection:bg-yellow-400 selection:text-black text-xs overflow-x-clip">
      <ThemeNavbar slug="urban-explorer" isStandalone={isStandalone} />
      <div id="hero">
      {/* Gritty Industrial Stencil Header */}
      <header className=" bg-[#121212] border-b-2 border-yellow-500 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400 text-black font-bold uppercase tracking-wider transition-colors hover:bg-yellow-300"
            >
              <ArrowLeft size={13} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-lg">🔦</span>
              <div>
                <h1 className="text-sm font-black tracking-widest text-yellow-400 uppercase">
                  VOID//SECTOR • SUBTERRANEAN URBAN EXPLORATION DOSSIER
                </h1>
                <p className="text-[10px] text-slate-500">Infiltration Protocol • Industrial Archaeology • Restricted Civil Infrastructure</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="bg-yellow-400 text-black px-2.5 py-1 font-black uppercase text-[10px]">
              CONFIDENTIAL REPORT
            </span>
          </div>
        </div>
      </header>

      {/* Main Gritty Terminal Layout */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <section className="border-2 border-yellow-500/40 bg-[#111111] p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-yellow-500/30 pb-3">
            <span className="font-black text-yellow-400 uppercase tracking-widest text-sm">
              [{selectedSite.code}] {selectedSite.name}
            </span>
            <span className="bg-red-950 text-red-400 px-2 py-0.5 border border-red-800 font-bold text-[10px]">
              {selectedSite.securityRisk}
            </span>
          </div>

          <div className="space-y-2 text-slate-300 leading-relaxed">
            <div><strong>STRUCTURE:</strong> {selectedSite.structureType}</div>
            <div><strong>ENTRYWAY:</strong> {selectedSite.accessPoint}</div>
            <div className="text-yellow-300"><strong>KIT LOADOUT:</strong> {selectedSite.gearRequired}</div>
          </div>
        </section>

        {/* Site Selector */}
        <section className="space-y-3">
          <h3 className="font-black text-yellow-400 uppercase tracking-wider text-sm flex items-center gap-2">
            <Terminal size={14} /> Catalogued Infiltration Targets
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LOCATIONS.map((loc) => (
              <div
                key={loc.code}
                onClick={() => setSelectedSite(loc)}
                className={`p-4 border-2 transition-all cursor-pointer space-y-2 ${
                  selectedSite.code === loc.code
                    ? 'bg-[#1a1a1a] border-yellow-400 text-white'
                    : 'bg-[#0f0f0f] border-slate-800 text-slate-400 hover:border-slate-600'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-yellow-400">
                  <span>{loc.code}</span>
                  <span className="text-slate-500">{loc.structureType}</span>
                </div>
                <div className="font-bold text-white text-xs leading-snug">{loc.name}</div>
                <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-900">{loc.securityRisk}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="urban-explorer" />
    </div>
  );
};

export default BrutalistSubterraneanUrbanExplorerWebsite;
