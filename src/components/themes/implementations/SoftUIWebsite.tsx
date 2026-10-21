"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sliders, Sun, Shield, Sparkles, Droplets } from "lucide-react";

interface SoftUIWebsiteProps {
  isStandalone?: boolean;
}

export const SoftUIWebsite: React.FC<SoftUIWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [sliderVal, setSliderVal] = useState(65);
  const [toggleState, setToggleState] = useState(true);

  return (
    <div className="relative min-h-screen w-full bg-[#F4F1EA] text-[#4A453E] font-sans selection:bg-[#D9D3C7] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#F4F1EA] text-[#4A453E] text-xs font-bold uppercase tracking-wider hover:bg-white transition-all shadow-[4px_4px_8px_#D0CBC0,-4px_-4px_8px_#FFFFFF]"
        >
          ← APPOSITORY // SOFT-UI
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-[40px] bg-[#F4F1EA] shadow-[12px_12px_24px_#D0CBC0,-12px_-12px_24px_#FFFFFF] space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#8A8275] block">
            GENTLE TACTILE SURFACES · RESTRAINED CONTRAST
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#2E2B26]">
            Soft UI Harmonic Calm
          </h1>
          <p className="text-xs sm:text-sm text-[#736C61] max-w-xl leading-relaxed">
            Eliminating aggressive high-contrast glare through low-frequency light falloff, pillowed organic extrusions, and soothing concave depressions.
          </p>
        </header>

        {/* Interactive Tactile Depression Controls */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          {/* Recessed Slider */}
          <div className="p-6 rounded-[32px] bg-[#F4F1EA] shadow-[inset_6px_6px_12px_#D0CBC0,inset_-6px_-6px_12px_#FFFFFF] space-y-4">
            <div className="flex justify-between items-center text-xs font-bold uppercase text-[#8A8275]">
              <span>Tactile Pressure Dimmer</span>
              <span className="text-[#2E2B26]">{sliderVal}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderVal}
              onChange={e => setSliderVal(Number(e.target.value))}
              className="w-full accent-[#8A8275] cursor-pointer"
            />
            <p className="text-xs text-[#736C61]">Recessed groove mimics molded foam depressed gently inward.</p>
          </div>

          {/* Extruded Toggle Button */}
          <div className="p-6 rounded-[32px] bg-[#F4F1EA] shadow-[8px_8px_16px_#D0CBC0,-8px_-8px_16px_#FFFFFF] flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-bold uppercase text-[#8A8275] block">Soft Pillowed Actuator</span>
              <h3 className="font-bold text-lg text-[#2E2B26]">Ambient Falloff Mode</h3>
            </div>
            <button
              onClick={() => setToggleState(!toggleState)}
              className={`w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-all ${
                toggleState
                  ? "shadow-[inset_4px_4px_8px_#D0CBC0,inset_-4px_-4px_8px_#FFFFFF] text-[#2E2B26]"
                  : "shadow-[6px_6px_12px_#D0CBC0,-6px_-6px_12px_#FFFFFF] text-[#8A8275]"
              }`}
            >
              {toggleState ? "DEPRESSED (ACTIVE INSET)" : "EXTRUDED (RESTING CONVEX)"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
