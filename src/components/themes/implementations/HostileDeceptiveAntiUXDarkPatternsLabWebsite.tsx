"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { 
  AlertTriangle, 
  HelpCircle, 
  X, 
  ShieldAlert, 
  Check, 
  Sparkles,
  RotateCcw
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AntiUxProps {
  isStandalone?: boolean;
}

export const HostileDeceptiveAntiUXDarkPatternsLabWebsite: React.FC<AntiUxProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [modalStage, setModalStage] = useState(1);
  const [optOutChecked, setOptOutChecked] = useState(false);

  return (
    <div className={`relative min-h-screen bg-[#1a1820] text-slate-200 font-sans select-none antialiased ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="anti-ux" isStandalone={isStandalone} />
      <div id="hero">
      {/* Anti-UX Masthead */}
      <header className="border-b border-purple-900/60 bg-[#251f30] px-6 py-3 flex flex-wrap gap-2 items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-rose-600 text-white flex items-center justify-center font-bold text-xs rounded">
            ⚠
          </div>
          <div>
            <h1 className="text-sm font-bold uppercase tracking-wider text-white">
              DARK PATTERNS LAB // ANTI-UX MUSEUM
            </h1>
            <p className="text-[10px] text-rose-400 font-mono">CRITICAL RESEARCH ON DECEPTIVE INTERFACES</p>
          </div>
        </div>

        <button 
          onClick={() => setModalStage(1)}
          className="px-3 py-1 bg-purple-950 border border-purple-800 text-xs text-purple-300 rounded font-mono"
        >
          RELOAD SIMULATION
        </button>
      </header>

      {/* Main Interactive Dark Pattern Simulator */}
      <main className="max-w-4xl mx-auto p-4 sm:p-8 space-y-6">
        <div className="border-2 border-rose-500/50 bg-[#231c2d] rounded-2xl p-6 sm:p-10 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-start border-b border-purple-800/60 pb-4">
            <div>
              <span className="text-xs font-mono text-rose-400 uppercase font-bold">
                EXPERIMENT #UX-08: THE ROACH MOTEL CANCELLATION TRAP
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Are you sure you don&apos;t want to not cancel?
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
            You are attempting to terminate your ultra-premium subscription. If you proceed, you will immediately lose your 48,000 loyalty gems, VIP concierge access, and your account will be marked for permanent archival deletion.
          </p>

          {/* Double-Negative Checkbox Trap */}
          <div className="p-4 bg-purple-950/40 border border-purple-800 rounded-xl space-y-2 text-xs">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={optOutChecked}
                onChange={(e) => setOptOutChecked(e.target.checked)}
                className="mt-0.5 accent-rose-500"
              />
              <span className="text-slate-300 leading-snug">
                Uncheck this box if you do <strong>not</strong> wish to decline remaining subscribed to our weekly newsletter partners.
              </span>
            </label>
          </div>

          {/* Confusing Inverted Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-purple-800/60">
            {/* The giant glowing button actually KEEPS the subscription */}
            <button
              onClick={() => alert("Success! Your subscription has been renewed for 12 months at $299/year.")}
              className="flex-1 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-black text-xs uppercase tracking-wider rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
            >
              KEEP MY AMAZING DISCOUNTS &amp; SAVE 90% (RECOMMENDED)
            </button>

            {/* The microscopic invisible button is the actual cancel */}
            <button
              onClick={() => setModalStage(2)}
              className="px-4 py-4 text-[10px] font-mono text-slate-500 hover:text-slate-300 transition-colors uppercase"
            >
              Confirm cancel without benefits &rarr;
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="anti-ux" footerNote={"© 2026 DARK PATTERNS LAB // ACM SIGCHI RESEARCH ON COGNITIVE EXPLOITATION"} />
    </div>
  );
};
