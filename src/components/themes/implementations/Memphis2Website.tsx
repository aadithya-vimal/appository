"use client";

import React, { useState } from "react";
import { useViewport } from "../glassmorphism/ViewportContext";
import { Sparkles, Box, Crown } from "lucide-react";

export const Memphis2Website: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#FFFBEA] text-[#111111] font-sans selection:bg-[#FF1493] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#FF1493] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md border-2 border-black rotate-[-3deg]"
        >
          ← APPOSITORY // SOTTSASS-MILANO
        </a>
      )}

      {/* Memphis bacterio squiggles & geometric chaos */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black rounded-3xl bg-[#00D4FF] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#FF1493] relative overflow-hidden">
          <div className="flex justify-between items-center text-xs font-mono text-black uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>MEMPHIS MILANO GROUP // MILAN FURNITURE FAIR 1981</span>
            <span>ETTORE SOTTSASS &amp; NATHALIE DU PASQUIER</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-white drop-shadow-[5px_5px_0px_#000] leading-none">
            Carlton<br /><span className="text-[#FFE600]">Totem</span>
          </h1>

          <p className="text-xs sm:text-sm text-black max-w-xl leading-relaxed font-bold">
            The Carlton bookcase: anthropomorphic diagonal limbs clad in colorful plastic laminates, bacterio squiggle patterns, and cheerful rebellion against sterile modernist good taste.
          </p>
        </header>

        {/* Memphis Iconic Furniture Pieces */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              piece: "THE CARLTON ROOM DIVIDER",
              designer: "Ettore Sottsass · 1981",
              desc: "Anthropomorphic silhouette with outstretched robot-like arms made of bright yellow, orange, and blue printed Formica laminates.",
            },
            {
              piece: "FIRST CHAIR",
              designer: "Michele De Lucchi · 1983",
              desc: "Tubular steel frame supporting a tilting circular wooden backrest with rotating painted wooden sphere armrests.",
            },
            {
              piece: "BACTERIO PRINT TEXTILE",
              designer: "Nathalie du Pasquier · 1982",
              desc: "Dense squiggly organic bacilli amoeba shapes printed in stark black-and-white across upholstery and ceramics.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white border-4 border-black space-y-2 shadow-[6px_6px_0px_#FFE600] hover:scale-105 transition-transform"
            >
              <span className="text-[10px] font-mono text-[#FF1493] font-black uppercase block">
                {item.designer}
              </span>
              <h3 className="text-lg font-black uppercase text-black">{item.piece}</h3>
              <p className="text-xs text-neutral-700 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-4 border-black pt-6 flex flex-wrap justify-between text-xs font-mono text-black uppercase tracking-widest font-black">
          <span>LISTENING TO BOB DYLAN'S 'MEMPHIS BLUES AGAIN'</span>
          <span>THE TRIUMPH OF RADICAL DESIGN OVER BOURGEOIS TASTE</span>
        </footer>
      </div>
    </div>
  );
};
