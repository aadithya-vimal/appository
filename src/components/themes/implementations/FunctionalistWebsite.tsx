"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Power, Sliders, Volume2, Radio, Check } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface FunctionalistWebsiteProps {
  isStandalone?: boolean;
}

export const FunctionalistWebsite: React.FC<FunctionalistWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [power, setPower] = useState(true);
  const [band, setBand] = useState<"FM" | "AM" | "SW">("FM");

  return (
    <div className="relative min-h-screen w-full bg-[#DCDCDC] text-[#222222] font-sans selection:bg-[#E53935] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="functionalist" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-10">

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Functionalist Radio Chassis */}
        <div className="p-8 sm:p-12 rounded-lg bg-[#EFEFEF] border border-[#BFBFBF] shadow-[0_20px_40px_rgba(0,0,0,0.12)] space-y-8">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CCCCCC] pb-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#666666] tracking-[0.25em] uppercase block">
                BRAUN APPARATEBAU · DIETER RAMS 1961
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111]">
                RT 20 Tischsuper
              </h1>
            </div>
            <button
              onClick={() => setPower(!power)}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-colors ${
                power ? "bg-[#E53935] text-white border-black" : "bg-[#CCCCCC] text-black border-[#999999]"
              }`}
            >
              <Power className="w-5 h-5" />
            </button>
          </header>

          {/* Precision Tuning Scale Grid */}
          <div className="p-6 bg-[#E5E5E5] border border-[#CCCCCC] rounded space-y-4">
            <div className="flex justify-between items-center text-xs font-mono text-[#555]">
              <span>TUNING SCALE: 88 — 108 MHZ</span>
              <div className="flex gap-2">
                {(["FM", "AM", "SW"] as const).map(b => (
                  <button
                    key={b}
                    onClick={() => setBand(b)}
                    className={`px-3 py-1 font-bold rounded text-xs transition-colors ${
                      band === b ? "bg-black text-white" : "bg-[#DDD] text-[#555]"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-8 bg-white border border-[#BBB] rounded relative overflow-hidden flex items-center px-4">
              <div className="w-full flex justify-between text-[10px] font-mono text-[#888]">
                <span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span>
              </div>
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#E53935]" />
            </div>
          </div>

          <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
            <div className="p-4 bg-[#F8F8F8] border border-[#DDD] space-y-1">
              <span className="text-[10px] text-[#666] font-bold uppercase">PRINCIPLE 01</span>
              <h3 className="font-bold text-[#111] text-sm">Innovative Utility</h3>
              <p className="text-xs text-[#666]">Development proceeds in tandem with technology.</p>
            </div>
            <div className="p-4 bg-[#F8F8F8] border border-[#DDD] space-y-1">
              <span className="text-[10px] text-[#666] font-bold uppercase">PRINCIPLE 02</span>
              <h3 className="font-bold text-[#111] text-sm">Aesthetic Quality</h3>
              <p className="text-xs text-[#666]">Only well-executed objects can be beautiful.</p>
            </div>
            <div className="p-4 bg-[#F8F8F8] border border-[#DDD] space-y-1">
              <span className="text-[10px] text-[#666] font-bold uppercase">PRINCIPLE 03</span>
              <h3 className="font-bold text-[#111] text-sm">As Little Design as Possible</h3>
              <p className="text-xs text-[#666]">Back to purity, back to simplicity.</p>
            </div>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="functionalist" />
    </div>
  );
};
