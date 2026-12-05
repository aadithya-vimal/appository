"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Sparkles, 
  Layers, 
  Compass, 
  Wind, 
  Sun, 
  Moon, 
  Feather, 
  RotateCw,
  Check
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface JapaneseMinimalismProps {
  isStandalone?: boolean;
}

export const WabiSabiJapaneseMinimalismRefugeWebsite: React.FC<JapaneseMinimalismProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedChamber, setSelectedChamber] = useState<"chashitsu" | "engawa" | "tsuboniwa">("chashitsu");

  return (
    <div className={`relative min-h-screen bg-[#f3efe6] text-[#2b2723] font-serif selection:bg-[#3d3832] selection:text-[#f3efe6] ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="japanese-minimalism-2" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Quiet Header */}
      <header className="border-b border-[#d8d2c4] bg-[#f3efe6]/90 backdrop-blur px-8 py-6 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 block mb-1">
              [侘寂 // 間 MA // THE BEAUTY OF IMPERFECTION &amp; VOID]
            </span>
            <h1 className="text-xl sm:text-2xl font-normal tracking-wide uppercase text-[#231f1c]">
              SUKIYA // JAPANESE MINIMALIST REFUGE
            </h1>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-neutral-600">KYOTO SANCTUARY &bull; 4.5 TATAMI</span>
          </div>
        </div>
      </header>

      {/* Main Peaceful Viewport */}
      <main className="max-w-7xl mx-auto p-6 sm:p-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-light text-[#1f1b18] leading-tight">
              Where empty space is not absence, <br />
              <span className="italic text-[#756a5c]">but quiet presence.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4a433b] leading-relaxed max-w-2xl font-serif">
              Rooted in the philosophy of Wabi-Sabi and Sen no Rikyu’s tea aesthetics. The texture of charred cedar (Yakisugi), the translucency of handmade washi paper, and the asymmetry of an unglazed raku ceramic cup.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#dcd5c7]">
              <div>
                <span className="text-xs font-mono uppercase text-neutral-500 block mb-1">間 (MA)</span>
                <p className="text-xs text-[#524a41] leading-relaxed">The deliberate interval of silence between sounds and the unbuilt space between structural pillars.</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-neutral-500 block mb-1">渋い (SHIBUI)</span>
                <p className="text-xs text-[#524a41] leading-relaxed">Subtle, unobtrusive beauty that deepens through natural weathering over decades.</p>
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-neutral-500 block mb-1">幽玄 (YŪGEN)</span>
                <p className="text-xs text-[#524a41] leading-relaxed">A profound, mysterious sense of the beauty of the universe veiled in gentle shadows.</p>
              </div>
            </div>
          </div>

          {/* Right Shoji Chamber Switcher */}
          <aside className="lg:col-span-4 bg-white border border-[#d8d2c4] p-6 space-y-4 shadow-sm">
            <h3 className="font-mono text-xs font-bold uppercase text-neutral-600 border-b border-[#eae4d6] pb-2">
              SANCTUARY SPATIAL ORIENTATION
            </h3>

            <div className="space-y-2 font-sans text-xs">
              {(["chashitsu", "engawa", "tsuboniwa"] as const).map((room) => (
                <button
                  key={room}
                  onClick={() => setSelectedChamber(room)}
                  className={`w-full text-left p-3 rounded border transition-all ${
                    selectedChamber === room
                      ? "border-[#3d3832] bg-[#f7f4ee] font-bold text-black"
                      : "border-[#e5dfd2] text-neutral-600 hover:border-neutral-400"
                  }`}
                >
                  <span className="block uppercase font-mono text-[10px] text-neutral-500">
                    {room === "chashitsu" ? "茶室 // TEA PAVILION" : room === "engawa" ? "縁側 // VERANDA BORDER" : "坪庭 // COURTYARD MOSS GARDEN"}
                  </span>
                  <span className="font-serif text-sm">
                    {room === "chashitsu" ? "Four-and-a-half mat crawl entrance" : room === "engawa" ? "Liminal threshold between garden and interior" : "Enclosed micro-ecosystem of rain-washed stone"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </main>
      </div>
      <ThemeEcosystemSuite slug="japanese-minimalism-2" />
    </div>
  );
};

export default WabiSabiJapaneseMinimalismRefugeWebsite;
