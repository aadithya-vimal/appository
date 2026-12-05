"use client";

import React, { useState } from 'react';
import { useViewport } from "@/components/viewport/ViewportContext";
import { EyeOff, Sparkles, CheckCircle2, Zap, Shield, Compass, Heart } from 'lucide-react';

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const ZeroFrictionContextualInvisibleUIWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = true }) => {
  const { isMobileView } = useViewport();
  const [implicitActions, setImplicitActions] = useState([
    { action: 'Smart Home Temperature adjusted to 21°C upon arrival detection', status: 'Completed' },
    { action: 'Prepared morning espresso machine as sleep cycle ended', status: 'Completed' },
    { action: 'Reordered Ethiopian coffee beans when canister weight reached 15%', status: 'Completed' },
    { action: 'Secured smart perimeter locks and armed alarm on departure', status: 'Completed' }
  ]);

  return (
    <div className={`relative min-h-screen bg-[#08090C] text-[#E5E7EB] font-sans selection:bg-[#6366F1] selection:text-white ${isStandalone ? '' : 'rounded-xl overflow-x-clip'}`}>
      <ThemeNavbar slug="invisible-ui" isStandalone={isStandalone} />
      <div id="hero">
      {/* Header */}
      <header className="border-b border-[#1A1D24] bg-[#0E1015] px-6 py-4 flex flex-wrap gap-2 justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center text-indigo-400">
            <EyeOff className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wide uppercase">INVISIBLE UI &bull; ZERO FRICTION</h1>
            <p className="text-xs text-indigo-400">Anticipatory Contextual Automation &bull; No Buttons Required</p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
          <Sparkles className="w-4 h-4" /> Zero-Click Implicit Mode
        </div>
      </header>

      {/* Main Stream */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-bold">The Best Interface is No Interface</span>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight leading-tight">
            Anticipating Needs Before They Become Commands
          </h2>
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-light">
            Every button is a cognitive hurdle. True elegance means computing works silently in the background, making zero demands on your attention while executing flawlessly.
          </p>
        </div>

        {/* Action Stream */}
        <div className="bg-[#0E1015] border border-[#1A1D24] rounded-2xl p-6 space-y-4 shadow-xl">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2">Automated Actions Log (Today)</span>
          <div className="space-y-3">
            {implicitActions.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3.5 bg-[#141820] rounded-xl border border-[#222733] text-xs">
                <span className="text-slate-200">{item.action}</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-mono font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      </div>
      <ThemeEcosystemSuite slug="invisible-ui" footerNote={"© 2026 Invisible Computing Principles · Golden Krishna Philosophy"} />
    </div>
  );
};

export default ZeroFrictionContextualInvisibleUIWebsite;
