"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const BrutalismWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const [comfortMode, setComfortMode] = useState(false);
  const [rawText, setRawText] = useState("RAW_INPUT_STREAM_01");

  return (
    <div className={`relative min-h-screen w-full ${comfortMode ? "bg-[#FFF8E7] text-[#333]" : "bg-white text-black"} font-serif selection:bg-black selection:text-white overflow-x-clip text-left`}>
      <ThemeNavbar slug="brutalism" isStandalone={isStandalone} />
      <div id="hero" className="p-2 sm:p-6">
      {/* Floating Standalone Return Button */}

      {/* Raw Brutalist Frame */}
      <div className="border-4 border-black p-4 sm:p-8 space-y-6 max-w-4xl">
        <div className="border-b-4 border-black pb-4">
          <h1 className="text-4xl sm:text-7xl font-bold tracking-tighter leading-none uppercase">
            BRUTALIST ARCHITECTURE MANIFESTO
          </h1>
          <p className="font-mono text-xs mt-2 text-red-600 font-bold uppercase">
            STATUS: RAW HTML // ZERO CSS FRAMEWORKS // ZERO CORPORATE POLITENESS
          </p>
        </div>

        {/* Anti-Design Text Body */}
        <div className="space-y-4 text-base sm:text-lg leading-snug">
          <p>
            Brutalism in digital design is not an aesthetic coating; it is an ethical stance against corporate homogeny. We reject rounded corners designed to comfort toddlers. We reject frictionless SaaS gradients designed to extract monthly recurring revenue.
          </p>
          <p className="font-mono text-sm bg-yellow-200 p-3 border-2 border-black inline-block">
            "FORM DOES NOT FOLLOW FUNCTION. FORM EXPOSES ITS OWN GUTS."
          </p>
        </div>

        {/* Raw Unstyled Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-4 border-black text-left font-mono text-xs sm:text-sm">
            <thead className="bg-black text-white">
              <tr>
                <th className="border-2 border-white p-2">CODE</th>
                <th className="border-2 border-white p-2">RAW MATERIAL</th>
                <th className="border-2 border-white p-2">CORPORATE LIE</th>
                <th className="border-2 border-white p-2">BRUTALIST TRUTH</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-2 border-black">
                <td className="border-2 border-black p-2 font-bold">01</td>
                <td className="border-2 border-black p-2">Border Radius</td>
                <td className="border-2 border-black p-2">"Soft & Friendly"</td>
                <td className="border-2 border-black p-2 bg-red-100 font-bold">0px Sharp Corners</td>
              </tr>
              <tr className="border-2 border-black">
                <td className="border-2 border-black p-2 font-bold">02</td>
                <td className="border-2 border-black p-2">Drop Shadow</td>
                <td className="border-2 border-black p-2">"Simulated Elevation"</td>
                <td className="border-2 border-black p-2 bg-red-100 font-bold">Zero Fake Physics</td>
              </tr>
              <tr className="border-2 border-black">
                <td className="border-2 border-black p-2 font-bold">03</td>
                <td className="border-2 border-black p-2">Hyperlinks</td>
                <td className="border-2 border-black p-2">"Invisible Hover"</td>
                <td className="border-2 border-black p-2 bg-red-100 font-bold text-blue-700 underline">Standard #0000EE Blue</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Interactive Raw Controls */}
        <div className="border-4 border-black p-4 bg-gray-100 space-y-3 font-mono text-xs">
          <div className="font-bold uppercase text-black">RAW HTML FORM INTERFACE:</div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={comfortMode}
                onChange={(e) => setComfortMode(e.target.checked)}
                className="w-4 h-4 rounded-none border-2 border-black"
              />
              <span className="font-bold">TOGGLE COMFORT PAPER TINT</span>
            </label>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="border-2 border-black p-2 bg-white flex-1 font-mono text-xs"
            />
            <button
              onClick={() => alert(`RAW SUBMIT: ${rawText}`)}
              className="px-4 py-2 bg-black text-white font-bold hover:bg-red-600 cursor-pointer"
            >
              SUBMIT DATA
            </button>
          </div>
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="brutalism" />
    </div>
  );
};
