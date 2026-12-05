"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Armchair, 
  Sparkles, 
  Layers, 
  Palette, 
  Compass, 
  RotateCw, 
  Heart, 
  Maximize2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface MidCenturyProps {
  isStandalone?: boolean;
}

export const EamesEraMidCenturyModernAestheticWebsite: React.FC<MidCenturyProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedFurniture, setSelectedFurniture] = useState<"lounge" | "shell" | "hang-it-all">("lounge");

  return (
    <div className={`relative min-h-screen bg-[#faf5eb] text-[#2b2520] font-sans selection:bg-[#c85a17] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="mid-century-modern" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Studio Header */}
      <header className="border-b-2 border-[#2b2520] bg-[#faf5eb] px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#c85a17] text-white flex items-center justify-center font-bold">
              <Armchair className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-[#2b2520]">
                EAMES ERA // MID-CENTURY MODERN DESIGN
              </h1>
              <p className="text-xs text-[#2a9d8f] font-mono font-bold">
                CHARLES &amp; RAY EAMES (1956) &bull; HERMAN MILLER &bull; CASE STUDY
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-[#2a9d8f] text-white font-bold uppercase rounded">
              MOLDED PLYWOOD // FIBERGLASS
            </span>
          </div>
        </div>
      </header>

      {/* Main Studio Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#2b2520] leading-tight">
              &ldquo;The details are not the details. <br />
              <span className="text-[#c85a17]">They make the design.&rdquo;</span>
            </h2>

            <p className="text-base sm:text-lg text-[#52463e] font-serif leading-relaxed">
              Pioneering three-dimensional molded plywood technology and organic fiberglass shells to bring ergonomic, beautiful, and mass-producible seating into everyday modern homes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t-2 border-[#2b2520] font-sans text-xs">
              <div className="bg-white p-4 border border-[#2b2520] shadow-[4px_4px_0px_#c85a17]">
                <span className="text-[#c85a17] font-bold block mb-1 uppercase">MOLDED PLYWOOD</span>
                <p className="text-neutral-700">Curving veneers under heat and hydraulic pressure for organic body contours.</p>
              </div>
              <div className="bg-white p-4 border border-[#2b2520] shadow-[4px_4px_0px_#2a9d8f]">
                <span className="text-[#2a9d8f] font-bold block mb-1 uppercase">FIBERGLASS SHELL</span>
                <p className="text-neutral-700">Lightweight molded polymer shells paired with slender wire Eiffel bases.</p>
              </div>
              <div className="bg-white p-4 border border-[#2b2520] shadow-[4px_4px_0px_#e76f51]">
                <span className="text-[#e76f51] font-bold block mb-1 uppercase">GIRARD TEXTILES</span>
                <p className="text-neutral-700">Vibrant geometric folk patterns infusing post-war spaces with human joy.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border-2 border-[#2b2520] p-6 space-y-4 shadow-[6px_6px_0px_#2b2520]">
            <h3 className="font-mono text-xs font-bold uppercase border-b border-neutral-300 pb-2">
              ICONIC FURNITURE MASTERPIECES
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["lounge", "shell", "hang-it-all"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setSelectedFurniture(item)}
                  className={`w-full text-left p-3 rounded border transition-all ${
                    selectedFurniture === item
                      ? "border-[#2b2520] bg-[#faf5eb] font-bold text-black"
                      : "border-neutral-300 text-neutral-600 hover:border-black"
                  }`}
                >
                  <span className="uppercase block font-bold text-[#c85a17]">
                    {item === "lounge" ? "Eames Lounge & Ottoman (670/671)" : item === "shell" ? "Molded Fiberglass Armchair (DAX)" : "Hang-It-All Coat Rack (1953)"}
                  </span>
                  <span className="text-[11px] font-sans text-neutral-600">
                    {item === "lounge" ? "Santos palisander veneer with supple black leather" : item === "shell" ? "Organic compound-curve shell with wire base" : "Playful multi-colored wooden spheres on steel frame"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="mid-century-modern" />
    </div>
  );
};

export default EamesEraMidCenturyModernAestheticWebsite;
