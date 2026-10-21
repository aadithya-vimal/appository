"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Camera, Aperture, Clock, Sliders, Shield, CircleDot } from "lucide-react";

export const SkeuomorphismWebsite: React.FC<{ isStandalone?: boolean }> = ({
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [aperture, setAperture] = useState<string>("f/2.8");
  const [shutterSpeed, setShutterSpeed] = useState<string>("1/500");
  const [iso, setIso] = useState<number>(400);
  const [shutterClicked, setShutterClicked] = useState(false);

  const handleShutter = () => {
    setShutterClicked(true);
    setTimeout(() => setShutterClicked(false), 200);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#1A1817] text-[#E8E6E3] font-sans selection:bg-[#B3804D] selection:text-black overflow-x-hidden text-left p-4 sm:p-10">
      {/* Textured Pebble Leather Grain Simulation */}
      <div className="absolute inset-0 bg-[radial-gradient(#2E2927_15%,transparent_16%)] bg-[size:6px_6px] pointer-events-none opacity-80" />

      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-4 py-2 rounded-md bg-gradient-to-b from-[#4A4543] to-[#2B2725] border-t border-white/30 border-b border-black/80 text-[#E8E6E3] font-bold text-xs uppercase tracking-wider shadow-[0_4px_10px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.4)] hover:brightness-110 active:scale-95 transition-all"
        >
          ← APPOSITORY // SKEUOMORPH
        </a>
      )}

      {/* Main Analog Instrument Body */}
      <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-[#383330] via-[#242120] to-[#151312] p-6 sm:p-10 border-4 border-[#524B47] shadow-[0_30px_70px_rgba(0,0,0,0.9),inset_0_2px_4px_rgba(255,255,255,0.3)] relative z-10 space-y-8">
        {/* Brushed Aluminum Top Plate */}
        <header className="p-6 rounded-2xl bg-gradient-to-b from-[#E3DFD8] via-[#CCC7BE] to-[#9C968B] border border-white/60 shadow-[inset_0_1px_2px_rgba(255,255,255,0.8),0_4px_12px_rgba(0,0,0,0.6)] flex flex-wrap items-center justify-between gap-4 text-[#2E2B28]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-b from-[#C4BFB5] to-[#787267] border-2 border-[#59544B] shadow-[inset_0_2px_4px_rgba(0,0,0,0.4),0_2px_4px_rgba(255,255,255,0.5)] flex items-center justify-center text-[#2E2B28]">
              <Camera className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#787267] block">
                ANALOG PRECISION OPTICS · WETZLAR GERMANY
              </span>
              <h1 className="text-xl sm:text-2xl font-serif font-black tracking-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.7)]">
                Leica Chronograph M3 Edition
              </h1>
            </div>
          </div>

          {/* Heavy Steel Shutter Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleShutter}
              className={`w-14 h-14 rounded-full bg-gradient-to-b from-[#EBE7E0] via-[#D1CBC0] to-[#969085] border-4 border-[#6E685F] shadow-[0_6px_12px_rgba(0,0,0,0.5),inset_0_2px_2px_rgba(255,255,255,0.9)] flex items-center justify-center transition-all ${
                shutterClicked ? "scale-90 shadow-inner" : "hover:brightness-105"
              }`}
            >
              <div className="w-6 h-6 rounded-full border border-[#807A71] shadow-inner flex items-center justify-center text-[10px] font-black text-[#524E48]">
                RELEASE
              </div>
            </button>
          </div>
        </header>

        {/* Rotary Knobs & Glass Lens Preview Section */}
        <section className={`grid gap-8 ${isMobileView ? "grid-cols-1" : "grid-cols-12"} items-center`}>
          {/* Glass Lens Chamber (6 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-6"} p-8 rounded-full aspect-square bg-[#0D0C0B] border-8 border-[#47413D] shadow-[0_15px_35px_rgba(0,0,0,0.9),inset_0_0_40px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center relative overflow-hidden mx-auto max-w-[320px]`}>
            {/* Concentric Glass Elements & Specular Reflections */}
            <div className="w-52 h-52 rounded-full border-4 border-[#615A54] bg-gradient-to-tr from-[#0F1E24] via-[#0A1215] to-[#1F333B] flex items-center justify-center relative shadow-inner">
              {/* Glass Specular Glare Arc */}
              <div className="absolute top-2 left-6 w-32 h-16 rounded-full bg-gradient-to-b from-white/30 to-transparent rotate-[-30deg] pointer-events-none blur-[2px]" />

              {/* Aperture Blades */}
              <Aperture className="w-24 h-24 text-[#B3804D] drop-shadow-[0_0_12px_rgba(179,128,77,0.5)] animate-spin duration-[20000ms]" />

              <div className="absolute bottom-4 text-center">
                <span className="text-[10px] font-mono font-bold text-[#E8E6E3]/70 uppercase tracking-wider block">
                  SUMMILUX 50MM F/1.4
                </span>
                <span className="text-xs font-black text-[#B3804D] font-mono">
                  {aperture} · {shutterSpeed} SEC
                </span>
              </div>
            </div>
          </div>

          {/* Brushed Metal Mechanical Controls (6 cols) */}
          <div className={`${isMobileView ? "w-full" : "col-span-6"} space-y-6`}>
            {/* Aperture Stepper Dial */}
            <div className="p-5 rounded-xl bg-gradient-to-b from-[#2B2725] to-[#1C1A19] border border-[#423C38] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_12px_rgba(0,0,0,0.5)] space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A39E98] flex items-center justify-between">
                <span>APERTURE CLICK-RING</span>
                <span className="font-mono text-[#B3804D]">{aperture}</span>
              </span>
              <div className="flex gap-2">
                {["f/1.4", "f/2.8", "f/5.6", "f/8.0", "f/16"].map((val) => (
                  <button
                    key={val}
                    onClick={() => setAperture(val)}
                    className={`flex-1 py-2 rounded font-mono text-xs font-bold uppercase transition-all ${
                      aperture === val
                        ? "bg-gradient-to-b from-[#B3804D] to-[#8C5D2E] text-white shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
                        : "bg-[#151312] text-[#8C867F] hover:text-white border border-[#332E2B]"
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            {/* Shutter Speed Dial */}
            <div className="p-5 rounded-xl bg-gradient-to-b from-[#2B2725] to-[#1C1A19] border border-[#423C38] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1),0_4px_12px_rgba(0,0,0,0.5)] space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A39E98] flex items-center justify-between">
                <span>ROTARY SHUTTER SPEED</span>
                <span className="font-mono text-[#B3804D]">{shutterSpeed}</span>
              </span>
              <div className="flex gap-2">
                {["1/125", "1/250", "1/500", "1/1000", "1/2000"].map((val) => (
                  <button
                    key={val}
                    onClick={() => setShutterSpeed(val)}
                    className={`flex-1 py-2 rounded font-mono text-xs font-bold uppercase transition-all ${
                      shutterSpeed === val
                        ? "bg-gradient-to-b from-[#B3804D] to-[#8C5D2E] text-white shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
                        : "bg-[#151312] text-[#8C867F] hover:text-white border border-[#332E2B]"
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3 Analog Material Feature Cards */}
        <section className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          <div className="p-5 rounded-xl bg-gradient-to-b from-[#262321] to-[#171514] border border-[#3D3734] shadow-md space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#B3804D] uppercase">MATERIAL I</span>
            <h4 className="font-serif font-bold text-sm text-[#E8E6E3]">Full-Grain Saddle Leather</h4>
            <p className="text-xs text-[#8C867F] leading-relaxed">
              Tactile organic grip with saddle-stitch embossed margins resisting sweat and mechanical slippage.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-gradient-to-b from-[#262321] to-[#171514] border border-[#3D3734] shadow-md space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#B3804D] uppercase">MATERIAL II</span>
            <h4 className="font-serif font-bold text-sm text-[#E8E6E3]">Solid Milled Brass</h4>
            <p className="text-xs text-[#8C867F] leading-relaxed">
              Knurled dials machined from single brass billets with debossed numerical engravings.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-gradient-to-b from-[#262321] to-[#171514] border border-[#3D3734] shadow-md space-y-2">
            <span className="text-[10px] font-mono font-bold text-[#B3804D] uppercase">MATERIAL III</span>
            <h4 className="font-serif font-bold text-sm text-[#E8E6E3]">Flint Optical Glass</h4>
            <p className="text-xs text-[#8C867F] leading-relaxed">
              Multi-coated mineral glass elements with purple magnesium fluoride anti-reflective flare coatings.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
