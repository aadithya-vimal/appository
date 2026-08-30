"use client";

import React, { useState } from "react";
import { GlassNavbar } from "./components/GlassNavbar";
import { GlassHero } from "./components/GlassHero";
import { GlassInteractiveConsole } from "./components/GlassInteractiveConsole";
import { GlassFeatures } from "./components/GlassFeatures";
import { GlassMetrics } from "./components/GlassMetrics";
import { GlassPricing } from "./components/GlassPricing";
import { GlassCTA } from "./components/GlassCTA";
import { GlassModal } from "./components/GlassModal";
import { GlassFooter } from "./components/GlassFooter";
import { ViewportProvider, ViewportMode } from "./ViewportContext";

interface GlassmorphismWebsiteProps {
  isStandalone?: boolean;
  viewportMode?: ViewportMode;
}

export const GlassmorphismWebsite: React.FC<GlassmorphismWebsiteProps> = ({
  isStandalone = false,
  viewportMode = "desktop",
}) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  return (
    <ViewportProvider viewportMode={viewportMode}>
      <div className="relative min-h-screen w-full max-w-full bg-[#070a12] text-white selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden font-sans isolate">
        {/* Dynamic Ambient Optical Orbs - Scoped properly to prevent bleed into shell */}
        <div
          className={`${
            isStandalone ? "fixed" : "absolute"
          } inset-0 pointer-events-none overflow-hidden z-0`}
        >
          <div className="absolute -top-40 -left-40 w-[550px] h-[550px] rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-transparent blur-[120px] animate-pulse-subtle" />
          <div className="absolute top-[35%] -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-purple-600/20 via-indigo-600/15 to-transparent blur-[140px] animate-float-slow" />
          <div className="absolute bottom-[10%] left-[20%] w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-cyan-600/15 via-emerald-500/10 to-transparent blur-[110px]" />
          {/* Subtle optical mesh grid overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
        </div>

        {/* Main Content Tree */}
        <div className="relative z-10 flex flex-col min-h-screen w-full max-w-full overflow-x-hidden">
          <GlassNavbar
            isStandalone={isStandalone}
            onOpenModal={() => setActiveModal("connect")}
          />

          <main className="flex-grow space-y-20 sm:space-y-32 pb-20 w-full max-w-full overflow-x-hidden">
            <GlassHero onLaunchDemo={() => setActiveModal("console")} />
            <GlassInteractiveConsole />
            <GlassFeatures />
            <GlassMetrics />
            <GlassPricing onSelectPlan={() => setActiveModal("pricing")} />
            <GlassCTA onGetStarted={() => setActiveModal("connect")} />
          </main>

          <GlassFooter />
        </div>

        {/* Interactive Glass Modal */}
        {activeModal && (
          <GlassModal
            type={activeModal}
            onClose={() => setActiveModal(null)}
          />
        )}
      </div>
    </ViewportProvider>
  );
};
