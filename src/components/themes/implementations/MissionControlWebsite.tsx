"use client";

import React, { useState, useEffect } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Rocket, Radio, Orbit, Activity, Shield, Flame } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MissionControlWebsiteProps {
  isStandalone?: boolean;
}

export const MissionControlWebsite: React.FC<MissionControlWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [countdown, setCountdown] = useState(254);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `T-00:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050A10] text-[#00F0FF] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="mission-control-2" isStandalone={isStandalone} />
      <div id="hero" className="p-4 sm:p-8">

      <div className="max-w-5xl mx-auto space-y-6">
        <header className="p-6 rounded-xl bg-[#091522] border-2 border-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.2)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Rocket className="w-8 h-8 text-[#00F0FF]" />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-emerald-500 text-black text-[10px] font-black uppercase rounded">GO FOR LAUNCH</span>
                <h1 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                  ARTEMIS IX // FLIGHT OPERATIONS CONSOLE
                </h1>
              </div>
              <span className="text-xs text-sky-300">KENNEDY SPACE CENTER LC-39B · LUNAR TRAJECTORY INSERTION</span>
            </div>
          </div>
          <div className="p-3 bg-black border border-[#00F0FF] rounded-lg text-center">
            <span className="text-[10px] text-neutral-400 block uppercase">COUNTDOWN CLOCK</span>
            <span className="text-2xl font-black text-white">{formatCountdown(countdown)}</span>
          </div>
        </header>

        {/* Flight Director Console Gauges */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          <div className="p-4 rounded-lg bg-[#091522] border border-[#00F0FF]/40 space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase">LIQUID HYDROGEN (LH2)</span>
            <div className="text-xl font-bold text-white">99.8% 142K</div>
            <span className="text-[10px] text-emerald-400">PRESSURIZED</span>
          </div>
          <div className="p-4 rounded-lg bg-[#091522] border border-[#00F0FF]/40 space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase">LIQUID OXYGEN (LOX)</span>
            <div className="text-xl font-bold text-white">100.0% 90K</div>
            <span className="text-[10px] text-emerald-400">CHILLED RECIRC</span>
          </div>
          <div className="p-4 rounded-lg bg-[#091522] border border-[#00F0FF]/40 space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase">STAGE 1 IGNITION</span>
            <div className="text-xl font-bold text-white">ARMED</div>
            <span className="text-[10px] text-amber-400">T-06.8S PYRO</span>
          </div>
          <div className="p-4 rounded-lg bg-[#091522] border border-[#00F0FF]/40 space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase">DOWNRANGE RADAR</span>
            <div className="text-xl font-bold text-white">LOCK (3 STATIONS)</div>
            <span className="text-[10px] text-emerald-400">TRACKING NOMINAL</span>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="mission-control-2" />
    </div>
  );
};
