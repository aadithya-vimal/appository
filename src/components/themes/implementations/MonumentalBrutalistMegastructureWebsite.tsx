"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Building2, 
  Layers, 
  Maximize, 
  ArrowUpRight, 
  ShieldCheck, 
  HardHat, 
  Compass, 
  Hammer, 
  Weight, 
  MoveUp, 
  ChevronRight, 
  Activity,
  Flame,
  Globe2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface Megastructure {
  id: string;
  name: string;
  codename: string;
  category: string;
  heightOrSpan: string;
  concreteVolume: string;
  steelMass: string;
  structuralIntegrity: number;
  status: "Operational" | "Active Erection" | "Excavation Phase";
  description: string;
}

interface MonumentalProps {
  isStandalone?: boolean;
}

export const MonumentalBrutalistMegastructureWebsite: React.FC<MonumentalProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedStructureId, setSelectedStructureId] = useState<string>("MEGA-01");
  const [concreteClass, setConcreteClass] = useState<"C120" | "C150" | "ULTRA-UHPC">("ULTRA-UHPC");
  const [stressMultiplier, setStressMultiplier] = useState<number>(1.0);

  const structures: Megastructure[] = [
    {
      id: "MEGA-01",
      name: "ARCHON PYRAMIDAL ARC-CITY",
      codename: "SECTOR-ZERO OMEGA",
      category: "Self-Contained Urban Monolith",
      heightOrSpan: "1,420 METERS",
      concreteVolume: "18,500,000 M³",
      steelMass: "4,200,000 TONS",
      structuralIntegrity: 99.8,
      status: "Operational",
      description: "A monolithic basalt-reinforced post-tensioned pyramidal arcology capable of sustaining 2.4 million inhabitants against atmospheric seismic shocks."
    },
    {
      id: "MEGA-02",
      name: "TETHYS TITAN HYDRO-GRAVITY DAM",
      codename: "PROJECT LEVIATHAN-7",
      category: "Continental Water Barrier",
      heightOrSpan: "680M HEIGHT // 4.8KM CREST",
      concreteVolume: "34,000,000 M³",
      steelMass: "6,100,000 TONS",
      structuralIntegrity: 98.4,
      status: "Active Erection",
      description: "Massive unyielding gravity dam engineered to hold back deep rift ocean reservoirs, driven by 48 subterranean twin-stage hydroelectric turbines."
    },
    {
      id: "MEGA-03",
      name: "APEX GEO-TETHER COUNTERWEIGHT TOWER",
      codename: "ORBITAL PILLAR NORD",
      category: "Equatorial Kinetic Anchor",
      heightOrSpan: "3,800M REINFORCED BASE",
      concreteVolume: "45,200,000 M³",
      steelMass: "11,400,000 TONS",
      structuralIntegrity: 99.9,
      status: "Operational",
      description: "Brutalist anchor monolith engineered with compressive carbon-lattice concrete to tether the equatorial orbital space elevator ribbon."
    },
    {
      id: "MEGA-04",
      name: "SUBTERRA BOREHOLE VAULT COMPLEX",
      codename: "CRUSTAL BASTION IV",
      category: "Deep Geologic Bastion",
      heightOrSpan: "-4,200M DEPTH",
      concreteVolume: "22,100,000 M³",
      steelMass: "5,800,000 TONS",
      structuralIntegrity: 100.0,
      status: "Excavation Phase",
      description: "Thermal-resistant monolithic bunker carved into stable tectonic cratons, armored against asteroid direct strikes and thermal pulses."
    }
  ];

  const currentMegastructure = structures.find((s) => s.id === selectedStructureId) || structures[0];

  return (
    <div className={`relative min-h-screen bg-[#111215] text-[#d6d8dd] font-sans selection:bg-neutral-100 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="monumental" isStandalone={isStandalone} />
      <div id="hero">
      <header className="border-b-4 border-[#2b2e35] bg-[#16181e] px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="w-4 h-4 bg-amber-500 inline-block" />
              <h1 className="text-xl md:text-2xl font-black tracking-tighter uppercase text-white font-mono">
                MONUMENTAL // HEAVY STRUCTURES CORPS
              </h1>
            </div>
            <p className="text-[11px] uppercase tracking-widest text-[#8b919d] font-mono">
              BUREAU OF MONOLITHIC CIVIL ENGINEERING
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-[#232731] border border-[#3b4150] text-amber-400 font-bold uppercase">
              SEISMIC CLASS IX COMPLIANT
            </span>
          </div>
        </div>
      </header>

      {/* Structure Selector Grid */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {structures.map((struct) => {
            const isSelected = struct.id === selectedStructureId;
            return (
              <button
                key={struct.id}
                onClick={() => setSelectedStructureId(struct.id)}
                className={`text-left p-4 border-4 transition-all ${
                  isSelected
                    ? "border-amber-500 bg-[#1e222a] shadow-xl"
                    : "border-[#262a34] bg-[#15171d] hover:border-[#42495a]"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#717786] mb-2">
                  <span>{struct.id}</span>
                  <span className={`px-1.5 py-0.5 text-[10px] font-bold ${
                    struct.status === "Operational"
                      ? "bg-emerald-950 text-emerald-300 border border-emerald-700"
                      : "bg-amber-950 text-amber-300 border border-amber-700"
                  }`}>
                    {struct.status}
                  </span>
                </div>
                <h3 className="font-black text-sm text-white uppercase leading-snug mb-1">
                  {struct.name}
                </h3>
                <div className="border-t border-[#262a34] pt-2 font-mono text-xs text-[#8b919d]">
                  SCALE: <strong className="text-white">{struct.heightOrSpan}</strong>
                </div>
              </button>
            );
          })}
        </div>

        {/* Deep Dive Dossier */}
        <div className="border-4 border-[#2b2e35] bg-[#161820] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <span className="text-xs font-mono font-bold text-amber-500 uppercase">
                {currentMegastructure.id} // {currentMegastructure.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase text-white font-mono">
                {currentMegastructure.name}
              </h3>
              <p className="text-sm text-[#9da3af] font-mono leading-relaxed pt-2">
                {currentMegastructure.description}
              </p>
            </div>

            <div className={`grid gap-3 border-t-2 border-[#2b2e35] pt-4 font-mono text-xs ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
              <div className="bg-[#101217] p-3 border border-[#2b2e35]">
                <span className="text-[#6e7584] block text-[10px] uppercase">SPAN</span>
                <span className="text-sm font-black text-white">{currentMegastructure.heightOrSpan}</span>
              </div>
              <div className="bg-[#101217] p-3 border border-[#2b2e35]">
                <span className="text-[#6e7584] block text-[10px] uppercase">CONCRETE</span>
                <span className="text-sm font-black text-amber-400">{currentMegastructure.concreteVolume}</span>
              </div>
              <div className="bg-[#101217] p-3 border border-[#2b2e35]">
                <span className="text-[#6e7584] block text-[10px] uppercase">STEEL</span>
                <span className="text-sm font-black text-white">{currentMegastructure.steelMass}</span>
              </div>
            </div>
          </div>

          {/* Right Stress Vector Matrix */}
          <div className="lg:col-span-5 bg-[#0f1116] border-2 border-[#2b2e35] p-5 font-mono space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#242833]">
              <span className="text-xs uppercase font-bold text-white">Structural Safety Tensor</span>
              <span className="text-xs text-emerald-400 font-bold">NOMINAL</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span>Compressive Margin:</span>
                  <span className="text-white font-bold">98.8%</span>
                </div>
                <div className="h-2 bg-[#222631] overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: "98.8%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span>Tensile Damping:</span>
                  <span className="text-white font-bold">96.4%</span>
                </div>
                <div className="h-2 bg-[#222631] overflow-hidden">
                  <div className="h-full bg-neutral-300" style={{ width: "96.4%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="monumental" />
    </div>
  );
};

export default MonumentalBrutalistMegastructureWebsite;
