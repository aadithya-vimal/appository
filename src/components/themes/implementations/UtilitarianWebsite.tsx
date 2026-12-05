"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { CheckSquare, Sliders, Battery, Radio } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const UtilitarianWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [toggleState, setToggleState] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#E5E7E8] text-[#1D2124] font-mono selection:bg-[#1D2124] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="utilitarian" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-12">

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-2 border-[#1D2124] p-8 bg-[#F0F2F3] space-y-4">
          <div className="flex justify-between items-center text-[10px] text-neutral-500 uppercase tracking-widest border-b border-[#1D2124]/20 pb-3">
            <span>STANDARD SPECIFICATION // MIL-STD-810H</span>
            <span>SECTION 4.2 · EQUIPMENT PROFILE</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-bold uppercase tracking-tight text-[#1D2124]">
            Utilitarian Systems
          </h1>

          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl leading-relaxed">
            Designed strictly for purpose. Absence of ornamentation, universal metric components, high-tactile toggle switch controls, and maximum ergonomic reliability.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={() => setToggleState(!toggleState)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-2 border-[#1D2124] transition-colors ${
                toggleState ? "bg-[#1D2124] text-white" : "bg-white text-[#1D2124]"
              }`}
            >
              POWER BUS: {toggleState ? "ENGAGED" : "STANDBY"}
            </button>
            <span className="text-xs text-neutral-500 font-bold">24V DC REGULATED</span>
          </div>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              id: "UNIT-01",
              title: "Rotary Potentiometer",
              param: "10kΩ Linear Taper",
              desc: "Knurled aluminum dial with engraved optical index marks and positive tactile detent clicks.",
            },
            {
              id: "UNIT-02",
              title: "Cast Magnesium Housing",
              param: "IP67 Ingress Rated",
              desc: "CNC-milled monoblock enclosure with fluoroelastomer perimeter O-ring environmental seal.",
            },
            {
              id: "UNIT-03",
              title: "Monochrome LCD Datastream",
              param: "Transflective 128×64",
              desc: "Direct sunlight readable display operating across extreme temperature ranges from -40°C to +85°C.",
            },
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white border-2 border-[#1D2124] space-y-2">
              <div className="flex justify-between text-[10px] text-neutral-500 font-bold">
                <span>{item.id}</span>
                <span>{item.param}</span>
              </div>
              <h3 className="text-base font-bold uppercase text-[#1D2124]">{item.title}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="utilitarian" footerNote={"DIN EN ISO 9001:2015 CERTIFIED DOCUMENTATION REVISION: C.04"} />
    </div>
  );
};
