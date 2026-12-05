'use client';

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from 'next/link';
import { ArrowLeft, Cpu, FlaskConical, Calendar, Users, Award, Shield, FileCode2, Clock, CheckCircle } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface CleanroomEquipment {
  name: string;
  category: string;
  facilityLocation: string;
  nextSlot: string;
  hourlyRate: string;
  status: 'Operational' | 'In Calibration' | 'Reserved';
}

const APPARATUS: CleanroomEquipment[] = [
  { name: 'Raith EBPG5200+ 100kV Electron Beam Lithography', category: 'Nanofabrication / Cleanroom Bay 3', facilityLocation: 'Center for Integrated Nanotechnologies', nextSlot: '14:00 Today', hourlyRate: '$85/hr Academic', status: 'Operational' },
  { name: 'Oxford Instruments PlasmaPro 100 ICP-RIE Etcher', category: 'Dry Etching & Thin Film Deposition', facilityLocation: 'Cleanroom Class 100 (Bay 1)', nextSlot: 'Tomorrow 09:30', hourlyRate: '$65/hr Academic', status: 'Operational' },
  { name: 'FEI Helios G4 DualBeam Focused Ion Beam (FIB-SEM)', category: 'Sample Prep & 3D Tomography', facilityLocation: 'Materials Characterization Core', nextSlot: 'In Maintenance until 16:00', hourlyRate: '$110/hr Academic', status: 'In Calibration' },
];

export const InterdisciplinaryResearchLabWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeFacility, setActiveFacility] = useState<CleanroomEquipment>(APPARATUS[0]);

  return (
    <div className="relative min-h-screen bg-[#080d14] text-slate-200 font-sans selection:bg-teal-500 selection:text-black overflow-x-clip">
      <ThemeNavbar slug="research-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Header */}
      <header className=" bg-[#0d1622]/95 backdrop-blur border-b border-teal-900/40 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-teal-400 text-xs font-semibold border border-teal-500/20 transition-colors"
            >
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-teal-950/50">
                <Cpu size={18} className="text-slate-950" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                  QUANTUM MATERIALS & NANOPHOTONICS RESEARCH LAB
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-700/50">
                    NSF MRSEC Center
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">Interdisciplinary Physics, Materials Science & Cleanroom Shared Core Facility</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-teal-400 bg-teal-950/60 px-3 py-1 rounded border border-teal-600/40">
              Cleanroom Air: Class 100 (ISO 5)
            </span>
          </div>
        </div>
      </header>

      {/* Main Lab View */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Lab Overview Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-[#0f1d2e] border border-teal-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Active NSF/DOE Grants</div>
            <div className="text-2xl font-bold text-white font-mono mt-1">$28.4 Million</div>
            <div className="text-[10px] text-teal-400 mt-1">4 Major Quantum Centers</div>
          </div>
          <div className="bg-[#0f1d2e] border border-teal-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">PhD Candidates & Postdocs</div>
            <div className="text-2xl font-bold text-teal-300 font-mono mt-1">42 Researchers</div>
            <div className="text-[10px] text-slate-400 mt-1">11 International Fellowships</div>
          </div>
          <div className="bg-[#0f1d2e] border border-teal-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Patents Granted / Pending</div>
            <div className="text-2xl font-bold text-cyan-300 font-mono mt-1">19 Patents</div>
            <div className="text-[10px] text-emerald-400 mt-1">Topological Quantum Devices</div>
          </div>
          <div className="bg-[#0f1d2e] border border-teal-900/30 p-4 rounded-xl">
            <div className="text-xs text-slate-400">Shared Tool Utilization</div>
            <div className="text-2xl font-bold text-purple-300 font-mono mt-1">91.4%</div>
            <div className="text-[10px] text-slate-400 mt-1">24/7 Academic Core Access</div>
          </div>
        </section>

        {/* Cleanroom Tool Reservation System */}
        <section className="bg-[#0f1d2e] border border-teal-900/30 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">Nanofabrication Core & Shared Instrument Fleet</h3>
              <p className="text-xs text-slate-400">Live reservation scheduling and cleanroom apparatus status</p>
            </div>
            <button className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-slate-950 font-bold text-xs transition-colors">
              Reserve Instrument Slot
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {APPARATUS.map((tool) => (
              <div
                key={tool.name}
                onClick={() => setActiveFacility(tool)}
                className={`p-4 rounded-lg border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                  activeFacility.name === tool.name
                    ? 'bg-[#14283f] border-teal-500 shadow-md'
                    : 'bg-[#0a1522] border-slate-800 hover:border-teal-800'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-white">{tool.name}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        tool.status === 'Operational'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'bg-amber-950 text-amber-300 border border-amber-800'
                      }`}
                    >
                      {tool.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Category: <span className="text-slate-300">{tool.category}</span> • Location: <span className="text-slate-300">{tool.facilityLocation}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs font-mono">
                  <div>
                    <span className="text-slate-400">Next Slot: </span>
                    <strong className="text-teal-300">{tool.nextSlot}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Rate: </span>
                    <strong className="text-white">{tool.hourlyRate}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="research-2" />
    </div>
  );
};

export default InterdisciplinaryResearchLabWebsite;
