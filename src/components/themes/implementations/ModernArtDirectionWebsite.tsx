"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Eye, ArrowRight, Crop } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface ModernArtDirectionWebsiteProps {
  isStandalone?: boolean;
}

export const ModernArtDirectionWebsite: React.FC<ModernArtDirectionWebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#0C0C0C] text-[#F0EDE8] font-sans selection:bg-[#F0EDE8] selection:text-black overflow-x-clip text-left">
      <ThemeNavbar slug="modern-art-direction" isStandalone={isStandalone} />
      <div id="hero">

      {/* Full-bleed hero composition */}
      <div className="h-72 sm:h-96 relative overflow-hidden bg-gradient-to-br from-[#1A0A0A] via-[#0A0A1A] to-[#0A1A0A]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-2 p-8">
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-[0.6em]">ART DIRECTION PORTFOLIO</span>
            <h1 className="text-5xl sm:text-8xl font-thin text-white tracking-tight">
              The Visual <em className="not-italic text-white/30">Idea</em>
            </h1>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0C0C0C] to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto p-6 sm:p-12 space-y-10">
        <p className="text-sm text-white/60 max-w-xl leading-relaxed">
          Art direction is the discipline of shaping visual communication at the level of intent—not execution. Where and why an image lives. What a layout prioritizes. Which silence is chosen.
        </p>

        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { num: "001", title: "Campaign Identity", desc: "Visual narrative threading across print, digital, and environmental surfaces." },
            { num: "002", title: "Image Selection", desc: "Photograph choice as editorial statement—every crop is an argument." },
            { num: "003", title: "Color as Voice", desc: "Chromatic temperature communicating emotional subtext beneath rational content." }
          ].map(item => (
            <div key={item.num} className="border-t border-white/10 pt-6 space-y-3">
              <span className="text-xs font-mono text-white/30">{item.num}</span>
              <h3 className="text-lg font-light text-white">{item.title}</h3>
              <p className="text-xs text-white/50 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
      <ThemeEcosystemSuite slug="modern-art-direction" />
    </div>
  );
};
