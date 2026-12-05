"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import Link from "next/link";
import { 
  Bot, 
  Cpu, 
  Activity, 
  AlertTriangle, 
  Eye, 
  Sliders, 
  ShieldAlert, 
  Zap, 
  Compass, 
  Sparkles,
  ChevronRight
} from "lucide-react";

import { ThemeNavbar, ThemeEcosystemSuite } from "@/components/themes/shared/ThemeEcosystemSections";
interface AndroidModel {
  id: string;
  designation: string;
  humanLikeness: number; // 0 to 100%
  familiarityScore: number; // -100 to +100
  skinSubsurfaceScattering: string;
  microSaccadeRate: string;
  status: "Valley Nadir (Revulsion)" | "Near-Human Harmony" | "Industrial Mechanical";
}

interface UncannyProps {
  isStandalone?: boolean;
}

export const UncannyValleyHumanoidTuringTestWebsite: React.FC<UncannyProps> = ({
  isStandalone = true,
}) => {
  const { isMobileView } = useViewport();
  const [selectedModelId, setSelectedModelId] = useState<string>("EVE-04");
  const [muscleTension, setMuscleTension] = useState<number>(88);
  const [eyeTrackingJitter, setEyeTrackingJitter] = useState<number>(12);

  const models: AndroidModel[] = [
    {
      id: "EVE-04",
      designation: "SYNTHETIC GYNOID EVE-IV",
      humanLikeness: 89,
      familiarityScore: -74,
      skinSubsurfaceScattering: "Silicone-Polymer Epidermis 0.4mm",
      microSaccadeRate: "140ms Periodic Saccade",
      status: "Valley Nadir (Revulsion)"
    },
    {
      id: "PRO-01",
      designation: "AUTONOMOUS ACTUATOR MK-1",
      humanLikeness: 35,
      familiarityScore: 45,
      skinSubsurfaceScattering: "Exposed Titanium Carbon Frame",
      microSaccadeRate: "0ms Fixed Optical Sensor",
      status: "Industrial Mechanical"
    },
    {
      id: "GEN-09",
      designation: "HOMO-SYNTHETICUS ALPHA",
      humanLikeness: 98,
      familiarityScore: 92,
      skinSubsurfaceScattering: "Living Bioceramic Collagen Matrix",
      microSaccadeRate: "Biological Asynchronous Blinking",
      status: "Near-Human Harmony"
    }
  ];

  const currentModel = models.find((m) => m.id === selectedModelId) || models[0];

  return (
    <div className={`relative min-h-screen bg-[#080a0e] text-[#d1d7e0] font-mono selection:bg-rose-600 selection:text-white ${isStandalone ? "" : "p-2"} overflow-x-clip`}>
      <ThemeNavbar slug="uncanny" isStandalone={isStandalone} />
      <div id="hero">
      {/* Top Android Lab Banner */}
      <header className="border-b border-[#1c2331] bg-[#0c1017]/90 backdrop-blur px-6 py-4 ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white shadow-[0_0_15px_#e11d48]">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-black uppercase tracking-wider text-white">
                UNCANNY VALLEY // HUMANOID ROBOTICS LAB
              </h1>
              <p className="text-[11px] text-neutral-400">
                MASAHIRO MORI GRAPH (1970) &bull; AFFECTIVE FAMILIARITY METRIC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="px-2.5 py-1 rounded bg-rose-950 border border-rose-700 text-rose-300 font-bold uppercase">
              STATUS: {currentModel.status}
            </span>
          </div>
        </div>
      </header>

      {/* Main Humanoid Diagnostics Stage */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Android Telemetry Canvas */}
          <div className="lg:col-span-8 bg-[#0d121c] border border-[#1e2738] rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center text-xs border-b border-[#1b2333] pb-3">
              <span className="text-rose-400 font-bold">{currentModel.id} // {currentModel.designation}</span>
              <span>LIKENESS: {currentModel.humanLikeness}%</span>
            </div>

            {/* Android Facial Silhouette Simulation */}
            <div className="aspect-[16/10] w-full bg-[#05070a] border border-[#171f2e] rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="w-40 h-52 border-2 border-rose-500/60 rounded-full relative flex flex-col items-center justify-center shadow-[0_0_30px_rgba(225,29,72,0.2)]">
                {/* Eyes */}
                <div className="flex gap-8 mb-4">
                  <div className="w-6 h-6 rounded-full border border-cyan-400 bg-black flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
                  </div>
                  <div className="w-6 h-6 rounded-full border border-cyan-400 bg-black flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-cyan-300 animate-ping" />
                  </div>
                </div>
                {/* Neutral Android Mouth */}
                <div className="w-12 h-1 bg-neutral-600 rounded-full mt-4" />
              </div>

              <div className="absolute bottom-3 left-3 bg-black/80 px-3 py-1 rounded text-[11px] text-rose-400 border border-rose-950">
                FAMILIARITY SCORE: {currentModel.familiarityScore > 0 ? `+${currentModel.familiarityScore}` : currentModel.familiarityScore}
              </div>
            </div>

            {/* Uncanny Curve Graph Simulator */}
            <div className="p-4 bg-[#080b12] border border-[#192233] rounded-xl space-y-2">
              <span className="text-xs font-bold uppercase text-white flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-rose-500" />
                MASAHIRO MORI EMOTIONAL RESPONSE CURVE
              </span>
              <div className="h-16 w-full flex items-end justify-between gap-1 pt-2">
                {[10, 25, 45, 60, 75, 85, 30, -50, -80, -70, -20, 40, 80, 95].map((val, idx) => (
                  <div 
                    key={idx}
                    className={`flex-1 rounded-t-xs ${val < 0 ? "bg-rose-600" : "bg-emerald-500"}`}
                    style={{ height: `${Math.abs(val)}%` }}
                    title={`Likeness ${idx * 7}% -> Score ${val}`}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[10px] text-neutral-500 pt-1">
                <span>0% Mechanical</span>
                <span className="text-rose-400 font-bold">Uncanny Valley Dip</span>
                <span>100% Fully Human</span>
              </div>
            </div>
          </div>

          {/* Right Android Tuning Panel */}
          <aside className="lg:col-span-4 bg-[#0d121c] border border-[#1e2738] rounded-2xl p-5 space-y-4 text-xs">
            <h3 className="font-bold uppercase text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-rose-400" />
              Biomimetic Actuator Tuning
            </h3>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Facial Muscle Tension:</span>
                <span className="text-rose-400 font-bold">{muscleTension}%</span>
              </div>
              <input 
                type="range"
                min="0"
                max="100"
                value={muscleTension}
                onChange={(e) => setMuscleTension(parseInt(e.target.value))}
                className="w-full accent-rose-500 bg-[#162030]"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-neutral-400">Micro-Saccade Jitter:</span>
                <span className="text-cyan-400 font-bold">{eyeTrackingJitter}ms</span>
              </div>
              <input 
                type="range"
                min="0"
                max="50"
                value={eyeTrackingJitter}
                onChange={(e) => setEyeTrackingJitter(parseInt(e.target.value))}
                className="w-full accent-cyan-400 bg-[#162030]"
              />
            </div>

            <div className="border-t border-[#1b2333] pt-3 space-y-1">
              <span className="text-neutral-400 text-[10px] block uppercase">SYNTHETIC SPEC:</span>
              <div className="p-3 bg-[#06080d] border border-[#141b29] rounded text-[11px] space-y-1">
                <div>SKIN: {currentModel.skinSubsurfaceScattering}</div>
                <div>SACCADE: {currentModel.microSaccadeRate}</div>
              </div>
            </div>
          </aside>
        </div>

        {/* Humanoid Selector Tabs */}
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase text-neutral-400">
            PROTOTYPE HUMAN-INTERFACE EXPERIMENTS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {models.map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedModelId(m.id)}
                className={`text-left p-4 rounded-xl border transition-all ${
                  m.id === selectedModelId
                    ? "border-rose-500 bg-[#141b29] shadow-lg"
                    : "border-[#1e2738] bg-[#0d121c] hover:border-neutral-600"
                }`}
              >
                <div className="flex justify-between text-xs text-neutral-500 mb-1">
                  <span className="text-rose-400 font-bold">{m.id}</span>
                  <span>{m.humanLikeness}% LIKENESS</span>
                </div>
                <h4 className="font-bold text-sm text-white uppercase mb-1">{m.designation}</h4>
                <p className="text-xs text-neutral-400">{m.status}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      </div>
      <ThemeEcosystemSuite slug="uncanny" />
    </div>
  );
};

export default UncannyValleyHumanoidTuringTestWebsite;
