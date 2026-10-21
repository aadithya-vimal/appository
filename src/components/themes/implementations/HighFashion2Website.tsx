"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface HighFashion2WebsiteProps {
  isStandalone?: boolean;
}

const works = [
  {
    n: "01",
    house: "IRIS VAN HERPEN",
    work: "Biopiracy 3D Polyurethane",
    desc: "Selective Laser Sintering (SLS) additive manufacturing creating flexible biomimetic exoskeleton gowns that ripple like ocean waves.",
  },
  {
    n: "02",
    house: "RICK OWENS",
    work: "Brutalist Architectural Gabardine",
    desc: "Monumental distorted wool and leather tailoring with extreme padded shoulders, dropped crotches, and towering tractor sole boots.",
  },
  {
    n: "03",
    house: "ALEXANDER MCQUEEN",
    work: "Voss Razor Clam Bodice · 2001",
    desc: "A dress entirely constructed from hundreds of hand-gathered North Sea razor clam shells, worn inside a glass padded asylum cube.",
  },
];

export const HighFashion2Website: React.FC<HighFashion2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08080A] text-[#F4F4F5] font-sans selection:bg-[#A3E635] selection:text-black overflow-x-hidden text-left">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#A3E635] text-black text-[10px] font-mono uppercase tracking-[0.25em] font-black hover:bg-white transition-all shadow-[0_0_20px_rgba(163,230,53,0.5)]"
        >
          ← APPOSITORY // KAWAKUBO-COUTURE
        </a>
      )}

      <div className={`flex ${isMobileView ? "flex-col" : "flex-row"}`}>
        <aside
          className={`${isMobileView ? "w-full border-b" : "w-12 border-r fixed top-0 left-0 h-screen"} border-neutral-800 bg-[#0C0C10] flex items-center justify-center py-6`}
        >
          <p className="text-[10px] font-mono uppercase tracking-[0.35em] text-neutral-500 [writing-mode:vertical-rl] whitespace-nowrap">
            FIG. 01–03 · BODY MEETS DRESS, MEETS BODY · COMME DES GARÇONS ARCHIVAL RETROSPECTIVE · PARIS AW 1997
          </p>
        </aside>

        <div className={`${isMobileView ? "w-full pt-16" : "w-full ml-12"} flex flex-col min-h-screen`}>
          <section className={`grid border-b border-neutral-800 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
            <div className="p-8 sm:p-12 border-neutral-800 flex flex-col justify-between gap-10 min-h-[60vh]">
              <div className="flex flex-wrap justify-between gap-2 text-[10px] font-mono text-[#A3E635] uppercase tracking-[0.3em] font-bold border-b border-neutral-800 pb-3">
                <span>PARIS · AUTUMN/WINTER 1997</span>
                <span className="text-neutral-500">PLATE 01 / 03</span>
              </div>
              <h1 className="text-5xl sm:text-7xl xl:text-8xl font-black uppercase tracking-tighter text-white leading-none">
                Architectural
                <br />
                <span className="text-[#A3E635]">Sculpture</span>
              </h1>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed font-mono">
                Rei Kawakubo&apos;s &quot;Lumps and Bumps&quot;: padded down pillows sewn into asymmetrical stretch gingham dresses, completely obliterating traditional notions of human anatomical beauty.
              </p>
            </div>

            <div className={`${isMobileView ? "border-t" : "border-l"} border-neutral-800 p-8 sm:p-12 flex flex-col justify-center gap-6`}>
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#A3E635] font-bold">
                EXHIBITION NOTE
              </span>
              <p className="text-lg sm:text-2xl font-light leading-snug text-white">
                Garments refuse the body and rebuild it: padding, exoskeletons, shells, and monument tailoring as contemporary sculpture.
              </p>
              <div className="grid grid-cols-3 gap-px bg-neutral-800 border border-neutral-800">
                {[
                  ["PLATES", "03"],
                  ["HOUSES", "03"],
                  ["YEAR", "1997"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-[#0C0C10] p-4 text-center">
                    <div className="text-xl font-black text-white">{v}</div>
                    <div className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">{k}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="flex-1">
            {works.map((item, i) => (
              <article
                key={item.n}
                className={`grid ${isMobileView ? "grid-cols-1 gap-3" : "grid-cols-[6rem_1fr_1.2fr] gap-8"} items-baseline px-8 sm:px-12 py-8 border-b border-neutral-800 hover:bg-[#0C0C10] transition-colors`}
              >
                <span className="text-3xl font-black text-[#A3E635] leading-none">{item.n}</span>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block">
                    {item.house}
                  </span>
                  <h3 className="text-base sm:text-xl font-bold uppercase text-white">{item.work}</h3>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed font-light">{item.desc}</p>
              </article>
            ))}
          </section>

          <footer className="px-8 sm:px-12 py-6 flex flex-wrap justify-between gap-2 text-[10px] font-mono text-neutral-500 uppercase tracking-widest font-bold">
            <span>THE DRESS IS NOT AN ORNAMENT // THE DRESS IS A SCULPTURAL BODY</span>
            <span>FASHION AS RADICAL CONTEMPORARY ART</span>
          </footer>
        </div>
      </div>
    </div>
  );
};
