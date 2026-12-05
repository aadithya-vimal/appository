"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Plus, Menu, Search, MoreVertical, FileText, Folder, Star, Share2, Check } from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
export const MaterialDesignWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [elevation, setElevation] = useState<number>(2);
  const [fabOpen, setFabOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("documents");

  return (
    <div className="relative min-h-screen w-full bg-[#ECEFF1] text-[#263238] font-sans selection:bg-[#E91E63] selection:text-white overflow-x-clip text-left">
      <ThemeNavbar slug="material-design" isStandalone={isStandalone} />
      <div id="hero" className="pb-16">
      {/* Floating Standalone Return Button */}

      {/* Material Primary App Bar (4dp elevation) */}
      <header className=" bg-[#3F51B5] text-white shadow-[0_4px_5px_0_rgba(0,0,0,0.14),0_1px_10px_0_rgba(0,0,0,0.12),0_2px_4px_-1px_rgba(0,0,0,0.2)]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-medium tracking-tight">Quantum Paper Workspace</h1>
              <span className="text-[11px] text-indigo-200 block font-normal">Material Design 2.0 Elevation Framework</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="max-w-6xl mx-auto px-4 flex gap-8 text-xs font-medium uppercase tracking-wider">
          {["documents", "shared", "starred"].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`py-3 border-b-2 transition-all ${
                activeTab === t
                  ? "border-[#FF4081] text-white font-bold"
                  : "border-transparent text-indigo-200 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      {/* Main Material Container */}
      <main className="max-w-5xl mx-auto p-4 sm:p-8 space-y-8 text-left">
        {/* Elevation & Physics Architecture Card (2dp elevation) */}
        <section className="p-6 sm:p-8 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] space-y-4">
          <div className="inline-block px-3 py-1 bg-indigo-50 text-[#3F51B5] rounded-full text-xs font-semibold uppercase tracking-wider">
            Z-INDEX PHYSICAL ELEVATION · 1DP TO 24DP
          </div>

          <h2 className="text-2xl sm:text-3xl font-normal text-slate-900">
            Surfaces behave like physical sheets of quantum paper.
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
            In Material Design, digital surfaces occupy space with thickness (1dp) and cast realistic ambient occlusion shadows. Objects cannot pass through each other; elevation changes reflect hierarchy and focus.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium">
            <span className="text-slate-500 uppercase tracking-wider">TEST CARD ELEVATION:</span>
            {[2, 8, 16].map((dp) => (
              <button
                key={dp}
                onClick={() => setElevation(dp)}
                className={`px-4 py-2 rounded uppercase tracking-wider transition-all ${
                  elevation === dp
                    ? "bg-[#3F51B5] text-white shadow-md font-bold"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {dp}DP ELEVATION
              </button>
            ))}
          </div>
        </section>

        {/* Dynamic Elevation Test Card */}
        <div
          className={`p-6 sm:p-8 rounded-lg bg-white transition-all duration-300 ${
            elevation === 2
              ? "shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]"
              : elevation === 8
              ? "shadow-[0_8px_10px_1px_rgba(0,0,0,0.14),0_3px_14px_2px_rgba(0,0,0,0.12),0_5px_5px_-3px_rgba(0,0,0,0.2)]"
              : "shadow-[0_16px_24px_2px_rgba(0,0,0,0.14),0_6px_30px_5px_rgba(0,0,0,0.12),0_8px_10px_-5px_rgba(0,0,0,0.2)]"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pink-100 text-[#E91E63] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-medium text-slate-800">Design_System_Spec_v2.pdf</h3>
                <span className="text-xs text-slate-400">Modified 14 minutes ago · 4.2 MB</span>
              </div>
            </div>
            <span className="text-xs font-bold text-[#3F51B5] uppercase bg-indigo-50 px-2 py-1 rounded">
              {elevation}dp Cast Shadow
            </span>
          </div>

          <p className="mt-4 text-xs text-slate-600 leading-relaxed">
            Notice how the shadow softens and spreads as the card is lifted higher off the desk surface, exactly mimicking a sheet of paper held above a work surface under directional lighting.
          </p>
        </div>

        {/* 3 Material Feature Cards */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-6 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] space-y-2">
            <h4 className="text-sm font-medium text-slate-900">Ink Ripple Feedback</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Touch points trigger expanding radial ink waves confirming user intent with sub-second feedback.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] space-y-2">
            <h4 className="text-sm font-medium text-slate-900">Semantic Color Accent</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Vibrant secondary Pink (#E91E63) draws focal attention to high-priority interactive touchpoints.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] space-y-2">
            <h4 className="text-sm font-medium text-slate-900">Strict 8dp Baseline Grid</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every component, icon, and margin adheres to an 8dp mathematical spacing interval.
            </p>
          </div>
        </div>
      </main>

      {/* Floating Action Button (FAB - 6dp elevation resting, 12dp pressed) */}
      <div className="sticky bottom-6 z-30 flex justify-end px-6 pointer-events-none">
        <button
          onClick={() => setFabOpen(!fabOpen)}
          className={`pointer-events-auto w-14 h-14 rounded-full bg-[#FF4081] hover:bg-[#E91E63] text-white flex items-center justify-center shadow-[0_3px_5px_-1px_rgba(0,0,0,0.2),0_6px_10px_0_rgba(0,0,0,0.14),0_1px_18px_0_rgba(0,0,0,0.12)] hover:shadow-[0_7px_8px_-4px_rgba(0,0,0,0.2),0_12px_17px_2px_rgba(0,0,0,0.14),0_5px_22px_4px_rgba(0,0,0,0.12)] transition-all ${
            fabOpen ? "rotate-45" : ""
          }`}
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>
      </div>
      <ThemeEcosystemSuite slug="material-design" />
    </div>
  );
};
