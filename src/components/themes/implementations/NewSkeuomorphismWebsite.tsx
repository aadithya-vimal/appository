"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sliders, Volume2, Power, Disc } from "lucide-react";

interface NewSkeuomorphismWebsiteProps {
  isStandalone?: boolean;
}

export const NewSkeuomorphismWebsite: React.FC<NewSkeuomorphismWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [knobVal, setKnobVal] = useState(65);

  return (
    <div className="relative min-h-screen w-full bg-[#D6D9DF] text-[#333842] font-sans selection:bg-[#3B82F6] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#E2E5EB] text-[#333842] text-xs font-bold uppercase tracking-wider shadow-[4px_4px_8px_#B8BCC6,-4px_-4px_8px_#FFFFFF] hover:brightness-105 transition-all"
        >
          ← APPOSITORY // NEO-SKEUO
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="p-8 sm:p-12 rounded-3xl bg-[#E2E5EB] shadow-[12px_12px_24px_#B8BCC6,-12px_-12px_24px_#FFFFFF] space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#6B7280] block">
            ANALOG HI-FI MEETS DIGITAL PRECISION · NEO-SKEUOMORPHISM
          </span>
          <h1 className="text-3xl sm:text-6xl font-extrabold tracking-tight text-[#1F242E]">
            Modern Skeuomorphism
          </h1>
          <p className="text-xs sm:text-sm text-[#4B5563] max-w-xl leading-relaxed">
            Evolved tactile design: physical materials, photorealistic light scattering, soft dual-direction shadows, knurled aluminum knobs, and stitched calfskin leather backing.
          </p>
        </header>

        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-2xl bg-[#E2E5EB] shadow-[8px_8px_16px_#B8BCC6,-8px_-8px_16px_#FFFFFF] space-y-2">
            <h3 className="font-bold text-[#1F242E] text-base">Photorealistic Lighting</h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">Calibrated key and fill shadows simulating physical tabletop directional light sources.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#E2E5EB] shadow-[8px_8px_16px_#B8BCC6,-8px_-8px_16px_#FFFFFF] space-y-2">
            <h3 className="font-bold text-[#1F242E] text-base">Micro-Textures</h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">Diamond knurling and radial brushed aluminum finishes communicating affordance.</p>
          </div>
          <div className="p-6 rounded-2xl bg-[#E2E5EB] shadow-[8px_8px_16px_#B8BCC6,-8px_-8px_16px_#FFFFFF] space-y-2">
            <h3 className="font-bold text-[#1F242E] text-base">Extruded Elevation</h3>
            <p className="text-xs text-[#4B5563] leading-relaxed">Continuous surface deformations rising seamlessly out of the background plane.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
