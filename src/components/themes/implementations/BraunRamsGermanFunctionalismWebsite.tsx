"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sliders, 
  Radio, 
  Layers, 
  Sparkles, 
  Compass, 
  Power, 
  RotateCw, 
  CheckCircle2
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface GermanFunctionalismProps {
  isStandalone?: boolean;
}

export const BraunRamsGermanFunctionalismWebsite: React.FC<GermanFunctionalismProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedProduct, setSelectedProduct] = useState<"sk4" | "t3" | "et66">("sk4");
  const [powerOn, setPowerOn] = useState<boolean>(true);

  return (
    <div className={`relative min-h-screen bg-[#e5e5e5] text-[#222222] font-sans selection:bg-[#ff5500] selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="german-functionalism" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Functional Header */}
      <header className="border-b border-[#cccccc] bg-[#ededed] px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#222222] text-white flex items-center justify-center font-bold">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-black uppercase tracking-wider text-black font-mono">
                BRAUN // GERMAN FUNCTIONALIST DESIGN
              </h1>
              <p className="text-xs text-neutral-600 font-mono font-bold">
                DIETER RAMS &bull; WENIGER, ABER BESSER &bull; KRONBERG (1955)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <button
              onClick={() => setPowerOn(!powerOn)}
              className={`px-3 py-1.5 rounded flex items-center gap-1.5 font-bold uppercase transition-colors ${
                powerOn ? "bg-[#00aa44] text-white" : "bg-[#888888] text-white"
              }`}
            >
              <Power className="w-3.5 h-3.5" /> {powerOn ? "POWER: ON" : "STANDBY"}
            </button>
          </div>
        </div>
      </header>

      {/* Main Showcase */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-[#f2f2f2] border border-[#d0d0d0] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="inline-block px-3 py-1 bg-[#222222] text-white font-mono text-xs font-bold uppercase rounded">
              TEN PRINCIPLES FOR GOOD DESIGN
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black leading-tight">
              &ldquo;GOOD DESIGN IS AS LITTLE DESIGN AS POSSIBLE.&rdquo;
            </h2>

            <p className="text-base sm:text-lg text-[#444444] font-serif leading-relaxed">
              Eliminating non-essential ornamentation to let the purity of function speak with crystal clarity. Matte light grey lacquered sheet metal, anodized aluminum dials, and an iconic pop of green or orange on the primary actuator.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#d8d8d8] font-mono text-xs">
              <div className="bg-white p-4 rounded border border-[#cccccc]">
                <span className="text-[#ff5500] font-bold block mb-1">INNOVATIVE</span>
                <p className="text-neutral-700">Technology and design develop in close unison to serve genuine human utility.</p>
              </div>
              <div className="bg-white p-4 rounded border border-[#cccccc]">
                <span className="text-[#00aa44] font-bold block mb-1">UNOBTRUSIVE</span>
                <p className="text-neutral-700">Neutral objects that leave room for the user’s own self-expression.</p>
              </div>
              <div className="bg-white p-4 rounded border border-[#cccccc]">
                <span className="text-black font-bold block mb-1">LONG-LASTING</span>
                <p className="text-neutral-700">Avoiding fashionable trends so the product remains relevant across decades.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-[#f2f2f2] border border-[#d0d0d0] rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="font-mono text-xs font-bold uppercase text-neutral-600 border-b border-[#dddddd] pb-2">
              CANONICAL BRAUN APPARATUS
            </h3>

            <div className="space-y-2 font-mono text-xs">
              {(["sk4", "t3", "et66"] as const).map((prod) => (
                <button
                  key={prod}
                  onClick={() => setSelectedProduct(prod)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    selectedProduct === prod
                      ? "border-black bg-white font-bold text-black shadow-sm"
                      : "border-[#d8d8d8] bg-[#ebebeb] text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span className="uppercase block font-bold text-black">
                    {prod === "sk4" ? "SK4 Radiogram (1956)" : prod === "t3" ? "T3 Pocket Radio (1958)" : "ET66 Calculator (1987)"}
                  </span>
                  <span className="text-[11px] font-sans text-neutral-600">
                    {prod === "sk4" ? "Snow White’s Coffin with acrylic glass lid" : prod === "t3" ? "Circular tuning wheel with perforated speaker grill" : "Round convex color-coded tactile buttons"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="german-functionalism" />
    </div>
  );
};

export default BraunRamsGermanFunctionalismWebsite;
