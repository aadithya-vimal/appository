"use client";

import React from "react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface DarkLuxury2WebsiteProps {
  isStandalone?: boolean;
}

const plates = [
  {
    n: "PLATE I",
    commission: "MARQUINA MARBLE HEARTH",
    detail: "Spanish Pyrenees Quarry",
    desc: "Zero-combustion bioethanol fireplace recessed into a monolithic slab of polished black limestone veined with natural quartz.",
    span: "lg:col-span-7",
    height: "h-72",
    surface: "bg-[linear-gradient(135deg,#0B0B0E_0%,#17171C_40%,#2A2A31_42%,#0D0D11_44%,#121218_70%,#0B0B0E_100%)]",
  },
  {
    n: "PLATE II",
    commission: "SMOKED CRYSTAL CELLAR",
    detail: "Bespoke Temperature 12°C",
    desc: "Three hundred bottles of Domaine de la Romanée-Conti secured in backlit matte titanium gimbals absorbing oceanic roll.",
    span: "lg:col-span-5",
    height: "h-72",
    surface: "bg-[linear-gradient(160deg,#0E1016_0%,#1B1F2A_45%,#3A3320_52%,#0F1116_60%,#0B0C10_100%)]",
  },
  {
    n: "PLATE III",
    commission: "BLACK PVD CHRONOMETER",
    detail: "Marine Tourbillon Clock",
    desc: "Triple-axis gyroscopic gimbaled tourbillon crafted in DLC-coated titanium compensating for vessel motion at 28 knots.",
    span: "lg:col-span-12",
    height: "h-56",
    surface: "bg-[linear-gradient(90deg,#0A0A0D_0%,#15151B_30%,#26262E_32%,#0C0C10_35%,#101014_60%,#2E2A20_85%,#0A0A0D_100%)]",
  },
];

export const DarkLuxury2Website: React.FC<DarkLuxury2WebsiteProps> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#08090C] text-[#EDEAE3] font-serif selection:bg-[#D4AF37] selection:text-black overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-black text-[10px] font-sans uppercase tracking-[0.25em] font-bold hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // SUPERYACHT-NOIR
        </a>
      )}

      <div className="max-w-6xl mx-auto space-y-14 pt-16">
        <header className="grid gap-8 lg:grid-cols-[1fr_auto] items-end border-b border-[#D4AF37]/25 pb-8">
          <div className="space-y-5">
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-[10px] font-sans text-[#D4AF37] uppercase tracking-[0.3em] font-bold">
              <span>SUPERYACHT OWNER&apos;S SUITE // MONACO HARBOR AT MIDNIGHT</span>
              <span className="text-neutral-500">CRUISING ALTITUDE: 45,000 FEET</span>
            </div>
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-light italic tracking-tight text-white leading-none">
              Nero Marquina &amp;
              <br />
              <span className="text-[#D4AF37] not-italic font-normal">Smoked Crystal</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed font-sans font-light">
              Basque black marble bookmatched with electric white lightning calcite veins, black mother-of-pearl caviar spoons, hand-stitched Hermès bridle leather bulkheads, and absolute discretion.
            </p>
          </div>
          <div className="font-sans text-[10px] uppercase tracking-[0.25em] text-neutral-500 lg:text-right leading-relaxed">
            PRIVATE COMMISSION DOSSIER
            <br />
            <span className="text-[#D4AF37]">03 ASSETS INDEXED</span>
          </div>
        </header>

        <section className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          {plates.map((plate) => (
            <figure key={plate.n} className={`${isMobileView ? "col-span-full" : plate.span} group`}>
              <div
                className={`${plate.surface} ${plate.height} w-full border border-[#D4AF37]/20 relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(212,175,55,0.08)_0%,transparent_35%)]" />
                <div className="absolute bottom-3 right-4 font-sans text-[9px] uppercase tracking-[0.3em] text-[#D4AF37]/60">
                  {plate.n}
                </div>
              </div>
              <figcaption className="mt-3 border-t border-[#D4AF37]/25 pt-3 flex flex-col sm:flex-row sm:items-baseline gap-x-6 gap-y-1">
                <span className="font-sans text-[10px] text-[#D4AF37] uppercase tracking-[0.25em] font-bold shrink-0 w-48">
                  {plate.detail}
                </span>
                <h3 className="text-base sm:text-lg font-normal italic text-white shrink-0">{plate.commission}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light sm:text-right sm:ml-auto">
                  {plate.desc}
                </p>
              </figcaption>
            </figure>
          ))}
        </section>

        <footer className="border-t border-[#D4AF37]/20 pt-6 flex flex-wrap justify-between gap-2 text-xs font-sans text-neutral-500 uppercase tracking-widest font-bold">
          <span>PRIVATE FAMILY OFFICE SANCTIONED ASSET PORTFOLIO</span>
          <span>WHISPER-QUIET ACOUSTIC INSULATION: 32 DECIBELS</span>
        </footer>
      </div>
    </div>
  );
};
