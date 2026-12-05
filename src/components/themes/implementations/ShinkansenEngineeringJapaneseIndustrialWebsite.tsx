"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Cpu, 
  Layers, 
  Activity, 
  ShieldCheck, 
  Sliders, 
  Sparkles, 
  Radio, 
  RotateCw, 
  CheckCircle2,
  Gauge
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface IndustrialSpec {
  id: string;
  name: string;
  category: string;
  tolerance: string;
  safetyRating: string;
  description: string;
}

interface JapaneseIndustrialProps {
  isStandalone?: boolean;
}

export const ShinkansenEngineeringJapaneseIndustrialWebsite: React.FC<JapaneseIndustrialProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedSpecId, setSelectedSpecId] = useState<string>("IND-01");
  const [activeSpeedKmH, setActiveSpeedKmH] = useState<number>(320);

  const specs: IndustrialSpec[] = [
    {
      id: "IND-01",
      name: "SERIES N700S SHINKANSEN BULLET TRAIN",
      category: "High-Speed Rail Rolling Stock",
      tolerance: "&plusmn;0.05 mm Aerodynamic Fairing",
      safetyRating: "Zero Fatality Record (60 Years)",
      description: "Dual supreme wing nose geometry engineered with computational fluid dynamics to eliminate tunnel sonic booms at 360 km/h."
    },
    {
      id: "IND-02",
      name: "SPRING DRIVE 9R01 PRECISION CALIBRE",
      category: "Horological Mechatronics",
      tolerance: "&plusmn;10 Seconds / Month Precision",
      safetyRating: "8-Day Power Reserve Trio-Barrel",
      description: "Unites the infinite winding torque of a mechanical mainspring with the quartz-stabilized electromagnetic glide wheel."
    },
    {
      id: "IND-03",
      name: "YELLOW ROBOTIC SIX-AXIS CELL",
      category: "Autonomous Factory Mechatronics",
      tolerance: "&plusmn;0.01 mm Repeatability",
      safetyRating: "IP67 Washdown ISO-4 Cleanroom",
      description: "Cast aluminum hollow-arm industrial mechatronics driven by closed-loop optical servo encoders."
    }
  ];

  const currentSpec = specs.find((s) => s.id === selectedSpecId) || specs[0];

  return (
    <div className={`relative min-h-screen bg-[#13161c] text-[#d6dbe6] font-mono selection:bg-amber-400 selection:text-black ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="japanese-industrial" isStandalone={isStandalone} />
      <div id="hero">
      {/* Heavy Precision Header */}
      <header className="border-b-2 border-[#2b3344] bg-[#181d26] px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-amber-400 text-black flex items-center justify-center font-black">
              <Gauge className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">
                JAPANESE INDUSTRIAL // PRECISION MECHATRONICS
              </h1>
              <p className="text-[11px] text-[#8e98ac]">
                KAIZEN ZERO-DEFECT QUALITY &bull; JIS B 0405 TOLERANCE SPEC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-2.5 py-1 bg-[#242c3d] border border-[#3b4760] text-amber-300 font-bold uppercase">
              SPEED: {activeSpeedKmH} KM/H [LOCKED]
            </span>
          </div>
        </div>
      </header>

      {/* Main Engineering Showcase */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#1a202b] border border-[#2b3547] rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center text-xs border-b border-[#283244] pb-2">
              <span className="text-amber-400 font-bold">{currentSpec.id} // {currentSpec.category}</span>
              <span>TOLERANCE: {currentSpec.tolerance}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
              {currentSpec.name}
            </h2>

            <p className="text-sm text-[#a4afc4] leading-relaxed font-sans">
              {currentSpec.description}
            </p>

            <div className={`grid gap-4 border-t border-[#283244] pt-4 text-xs ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
              <div className="bg-[#12161f] p-3 border border-[#2b3547]">
                <span className="text-neutral-500 block text-[10px] uppercase">MANUFACTURING TOLERANCE</span>
                <span className="text-sm font-bold text-white">{currentSpec.tolerance}</span>
              </div>
              <div className="bg-[#12161f] p-3 border border-[#2b3547]">
                <span className="text-neutral-500 block text-[10px] uppercase">OPERATIONAL SAFETY RATING</span>
                <span className="text-sm font-bold text-amber-400">{currentSpec.safetyRating}</span>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#1a202b] border border-[#2b3547] rounded-2xl p-5 space-y-4 text-xs">
            <h3 className="font-bold uppercase text-white border-b border-[#283244] pb-2">
              TELEMETRY PARAMETERS
            </h3>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Velocity Setpoint:</span>
                <span className="text-amber-400 font-bold">{activeSpeedKmH} km/h</span>
              </div>
              <input 
                type="range"
                min="0"
                max="450"
                step="10"
                value={activeSpeedKmH}
                onChange={(e) => setActiveSpeedKmH(parseInt(e.target.value))}
                className="w-full accent-amber-400 bg-[#2b3547]"
              />
            </div>
          </aside>
        </div>

        {/* Specs Grid */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase text-neutral-400">
            JAPANESE PRECISION ARTIFACTS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {specs.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSpecId(s.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  s.id === selectedSpecId
                    ? "border-amber-400 bg-[#242c3d] shadow-lg"
                    : "border-[#2b3547] bg-[#1a202b] hover:border-neutral-500"
                }`}
              >
                <span className="text-xs text-amber-400 font-bold block mb-1">{s.id}</span>
                <h4 className="font-bold text-xs text-white uppercase mb-1">{s.name}</h4>
                <p className="text-[11px] text-neutral-400 truncate">{s.category}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="japanese-industrial" />
    </div>
  );
};

export default ShinkansenEngineeringJapaneseIndustrialWebsite;
