"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  Sparkles, 
  Flame, 
  Smile, 
  Volume2, 
  RotateCcw,
  Zap
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface IntentionalUglyProps {
  isStandalone?: boolean;
}

export const IntentionalUglyGrossAestheticsWebsite: React.FC<IntentionalUglyProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [clickCount, setClickCount] = useState(0);

  return (
    <div className={`relative min-h-screen bg-[#00ff00] text-[#ff00ff] font-serif select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`} style={{
      backgroundImage: "radial-gradient(#ff0000 2px, transparent 2px)",
      backgroundSize: "16px 16px"
    }}>
      <ThemeNavbar slug="intentional-ugly" isStandalone={isStandalone} />
      <div id="hero">
      {/* Ugly Banner */}
      <header className="border-8 border-dashed border-red-600 bg-yellow-400 p-4 text-center shadow-[10px_10px_0px_#0000ff]">
        <h1 className="text-2xl sm:text-4xl font-black uppercase text-blue-800 tracking-widest drop-shadow-[3px_3px_0px_#ff0000]">
          ★ THE ULTIMATE INTENTIONAL UGLY SHRINE ★
        </h1>
        <p className="text-xs font-bold text-red-700 font-sans uppercase mt-1">
          A CURED VACCINE AGAINST BLAND CORPORATE MINIMALISM
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6 space-y-8">
        <section className="border-8 border-double border-blue-700 bg-white p-6 sm:p-10 shadow-[14px_14px_0px_#ff00ff] text-center space-y-6">
          <div className="inline-block p-4 bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 border-4 border-black text-black font-black text-xl sm:text-2xl transform -rotate-2">
            WHY DOES EVERYTHING LOOK THE SAME???
          </div>

          <p className="text-base sm:text-lg font-bold text-purple-900 leading-relaxed font-sans">
            We spent 15 years optimizing contrast ratios, rounded pill buttons, and soft gray cards until every single website on the planet looked like an insurance company brochure. This page is our screaming manifesto of chromatic rebellion!
          </p>

          <div className="p-4 bg-yellow-200 border-4 border-dashed border-purple-600 flex flex-col sm:flex-row justify-around items-center gap-4">
            <span className="text-sm font-black text-red-600 font-mono">CLICKS RECORDED: {clickCount}</span>
            <button
              onClick={() => setClickCount(c => c + 1)}
              className="px-6 py-3 bg-red-600 hover:bg-red-500 text-yellow-300 font-black text-base border-4 border-black shadow-[6px_6px_0px_#000] uppercase transition-transform active:scale-95"
            >
              CLICK ME FOR MAXIMUM UGLY POWER!
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="intentional-ugly" footerNote={"BEST VIEWED IN NETSCAPE NAVIGATOR ON A CRT MONITOR WITH AUDIO ON MAX // 2026"} />
    </div>
  );
};
