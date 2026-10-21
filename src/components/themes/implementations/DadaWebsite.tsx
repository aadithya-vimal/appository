"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const DadaWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#EFE9DC] text-black font-serif selection:bg-[#CC2200] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#CC2200] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md rotate-[-4deg]"
        >
          ← APPOSITORY // CABARET-DADA
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-white p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#CC2200] relative rotate-[-1deg]">
          <div className="flex justify-between items-center text-xs font-mono text-[#CC2200] uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>CABARET VOLTAIRE ZÜRICH // SPIEGELGASSE 1 · 1916</span>
            <span>DADA MANIFESTO: TRISTAN TZARA</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tighter text-black leading-none">
            DADA DADA<br /><span className="text-[#CC2200] rotate-2 inline-block">NE RIEN!</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-bold">
            "To make a Dadaist poem: Take a newspaper. Take some scissors. Choose an article. Cut it out. Then cut out each word and put them all in a bag. Shake gently."
          </p>
        </header>

        {/* Readymade & Absurdist Artifacts */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              readymade: "R. MUTT 1917 // DUCHAMP",
              title: "Fountain (Readymade)",
              desc: "A standard glazed Bedfordshire porcelain urinal turned 90 degrees on its back and submitted to the Society of Independent Artists.",
            },
            {
              readymade: "CHANCE COLLAGE // ARP",
              title: "Squares Arranged According to the Laws of Chance",
              desc: "Torn scraps of colored paper dropped from chest height onto cardboard and pasted wherever they landed at rest.",
            },
            {
              readymade: "SOUND POETRY // BALL",
              title: "Karawane Phonetic Chant",
              desc: "'gadji beri bimba glandridi laula lonni cadori' recited inside a cardboard lobster costume at Cabaret Voltaire.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 bg-white border-3 border-black space-y-2 shadow-[6px_6px_0px_#000000] ${
                i === 0 ? "rotate-[-2deg]" : i === 1 ? "rotate-[2.5deg]" : "rotate-[-1.5deg]"
              }`}
            >
              <span className="text-[10px] font-mono text-[#CC2200] font-black uppercase block">
                {item.readymade}
              </span>
              <h3 className="text-xl font-black uppercase text-black">{item.title}</h3>
              <p className="text-xs text-neutral-700 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-4 border-black pt-6 flex flex-wrap justify-between text-xs font-mono text-neutral-600 uppercase tracking-widest font-black">
          <span>DADA DESTROYS EVERYTHING · DADA CREATES NOTHING</span>
          <span>LONG LIVE FREE ARTISTIC ABSURDISM</span>
        </footer>
      </div>
    </div>
  );
};
