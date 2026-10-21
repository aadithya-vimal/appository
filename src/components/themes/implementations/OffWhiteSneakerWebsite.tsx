"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Tag, Sparkles, Compass } from "lucide-react";

export const OffWhiteSneakerWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  return (
    <div className="relative min-h-screen w-full bg-[#F4F1EA] text-[#0A0A0A] font-mono selection:bg-[#FF4F00] selection:text-white overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-[#FF4F00] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-md"
        >
          ← APPOSITORY // "THE-TEN"
        </a>
      )}

      {/* Industrial quotation deconstruction */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-black bg-[#FAF8F3] p-8 sm:p-14 space-y-6 shadow-[10px_10px_0px_#000] relative">
          <div className="flex justify-between items-center text-xs text-[#FF4F00] uppercase tracking-[0.3em] font-black border-b-2 border-black pb-3">
            <span>OFF-WHITE c/o VIRGIL ABLOH™ // "THE TEN" DECONSTRUCTION</span>
            <span className="text-black">MILAN, ITALY © 2017</span>
          </div>

          <h1 className="text-5xl sm:text-9xl font-black uppercase tracking-tight text-black leading-none">
            "AIR"<br /><span className="text-[#FF4F00]">"SHOELACES"</span>
          </h1>

          <p className="text-xs sm:text-sm text-neutral-700 max-w-xl leading-relaxed font-sans font-bold">
            Red industrial plastic zip-ties, raw unstitched yellowing foam padding exposed along shoe collars, Helvetica Bold in quotation marks, and treating modern sneakers as readymade sculpture.
          </p>
        </header>

        {/* The Ten Deconstructed Icons */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              shoe: `"AIR JORDAN 1" // CHICAGO`,
              material: "Exposed Foam & Blue Stitching",
              desc: "The iconic silhouette sliced apart with an X-Acto knife, the Swoosh re-attached with loose neon zigzag hand-stitches.",
            },
            {
              shoe: `"AIR PRESTO" // CAGE`,
              material: "Thermal Mesh & Industrial Strap",
              desc: "Reverse tongue styling with oversized Helvetica text on the medial side wall and a rubber velcro heel anchor band.",
            },
            {
              shoe: `"BLAZER MID" // OVERSIZED`,
              material: "Translucent Ripstop & Suede",
              desc: "Swoosh enlarged and dropped so low it dips right into the vulcanized rubber midsole wall.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white border-2 border-black space-y-2 shadow-[4px_4px_0px_#000] hover:border-[#FF4F00] transition-colors"
            >
              <span className="text-[10px] text-[#FF4F00] font-black uppercase block">
                {item.material}
              </span>
              <h3 className="text-base font-black uppercase text-black">{item.shoe}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t-2 border-black pt-6 flex flex-wrap justify-between text-xs text-neutral-600 uppercase tracking-widest font-black">
          <span>"DEFINING THE GREY AREA BETWEEN BLACK AND WHITE AS THE COLOR OFF-WHITE"</span>
          <span>DO NOT REMOVE RED ZIP-TIE TAG</span>
        </footer>
      </div>
    </div>
  );
};
