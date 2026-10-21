"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface Memphis2WebsiteProps {
  isStandalone?: boolean;
}

const pieces = [
  {
    piece: "THE CARLTON ROOM DIVIDER",
    designer: "Ettore Sottsass · 1981",
    desc: "Anthropomorphic silhouette with outstretched robot-like arms made of bright yellow, orange, and blue printed Formica laminates.",
    rotate: "-rotate-2",
    offset: "sm:ml-0",
    tone: "bg-[#FFE600]",
  },
  {
    piece: "FIRST CHAIR",
    designer: "Michele De Lucchi · 1983",
    desc: "Tubular steel frame supporting a tilting circular wooden backrest with rotating painted wooden sphere armrests.",
    rotate: "rotate-3",
    offset: "sm:ml-24",
    tone: "bg-[#FF1493] text-white",
  },
  {
    piece: "BACTERIO PRINT TEXTILE",
    designer: "Nathalie du Pasquier · 1982",
    desc: "Dense squiggly organic bacilli amoeba shapes printed in stark black-and-white across upholstery and ceramics.",
    rotate: "-rotate-1",
    offset: "sm:ml-10",
    tone: "bg-white",
  },
];

export const Memphis2Website: React.FC<Memphis2WebsiteProps> = ({ isStandalone = false }) => {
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

      <div className="absolute top-24 right-8 w-16 h-16 rounded-full bg-[#FFE600] border-4 border-black rotate-12 hidden sm:block" />
      <div className="absolute bottom-40 left-4 w-0 h-0 border-l-[28px] border-r-[28px] border-b-[48px] border-l-transparent border-r-transparent border-b-[#00D4FF] -rotate-12 hidden sm:block" />
      <div className="absolute top-1/3 right-16 hidden lg:block">
        <div className="flex flex-col gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="w-14 h-2 bg-black rounded-full" />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto pt-16 space-y-16">
        <header className="border-4 border-black rounded-3xl bg-[#00D4FF] p-8 sm:p-12 space-y-5 shadow-[12px_12px_0px_#FF1493] -rotate-1 sm:-rotate-2 sm:ml-6">
          <div className="flex flex-wrap justify-between gap-2 text-[10px] font-mono text-black uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>MEMPHIS MILANO GROUP // MILAN FURNITURE FAIR 1981</span>
            <span>ETTORE SOTTSASS &amp; NATHALIE DU PASQUIER</span>
          </div>
          <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white drop-shadow-[5px_5px_0px_#000] leading-none">
            Carlton <span className="text-[#FFE600]">Totem</span>
          </h1>
          <p className="text-xs sm:text-sm text-black max-w-xl leading-relaxed font-bold">
            The Carlton bookcase: anthropomorphic diagonal limbs clad in colorful plastic laminates, bacterio squiggle patterns, and cheerful rebellion against sterile modernist good taste.
          </p>
        </header>

        <div className="space-y-10">
          {pieces.map((item, i) => (
            <div key={i} className={`${isMobileView ? "" : item.offset} ${isMobileView ? "" : i % 2 === 0 ? "sm:mr-32" : "sm:mr-10"}`}>
              <div
                className={`${item.tone} ${item.rotate} max-w-lg p-6 sm:p-7 rounded-2xl border-4 border-black space-y-2 shadow-[8px_8px_0px_#000] hover:rotate-0 transition-transform`}
              >
                <span className="text-[10px] font-mono text-black/70 uppercase block font-black tracking-widest">
                  {item.designer}
                </span>
                <h3 className="text-2xl font-black uppercase text-black">{item.piece}</h3>
                <p className="text-xs font-bold text-neutral-800 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 -rotate-1">
          {["BACTERIO", "FORMICA", "TOTEM", "LAMINATE", "ZIG-ZAG"].map((tag, i) => (
            <span
              key={tag}
              className={`px-4 py-1.5 rounded-full border-2 border-black text-[10px] font-black uppercase tracking-widest ${
                ["bg-[#FFE600]", "bg-[#00D4FF]", "bg-[#FF1493] text-white", "bg-white", "bg-black text-white"][i]
              } ${i % 2 ? "rotate-2" : "-rotate-2"}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <footer className="border-t-4 border-black pt-6 flex flex-wrap justify-between gap-2 text-xs font-mono text-black uppercase tracking-widest font-black">
          <span>LISTENING TO BOB DYLAN&apos;S &apos;MEMPHIS BLUES AGAIN&apos;</span>
          <span>THE TRIUMPH OF RADICAL DESIGN OVER BOURGEOIS TASTE</span>
        </footer>
      </div>
    </div>
  );
};
