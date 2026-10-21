"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Glasses, Sparkles, Compass, Eye, Film } from "lucide-react";

export const Anaglyph3dChromaticShiftWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [depthShift, setDepthShift] = useState(6);

  return (
    <div className="relative min-h-screen w-full bg-[#04060E] text-[#EDE9FE] font-mono selection:bg-[#00F0FF] selection:text-black overflow-x-hidden text-left p-4 sm:p-12">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-none bg-gradient-to-r from-[#EF4444] to-[#00F0FF] text-black text-[10px] uppercase tracking-[0.2em] font-black hover:bg-white transition-all shadow-md"
        >
          ← APPOSITORY // ANAGLYPH-3D-1953
        </a>
      )}

      {/* Red/Cyan Anaglyph 3D container */}
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="border-4 border-slate-700 bg-[#0A101E] p-8 sm:p-14 space-y-6 shadow-2xl relative">
          <div className="flex justify-between items-center text-xs uppercase tracking-[0.3em] font-black border-b border-slate-800 pb-3">
            <span className="text-[#00F0FF]">RED/CYAN STEREOSCOPY // 1950S 3D COMIC BOOK PRINTING</span>
            <span className="text-[#EF4444]">PARALLAX DEPTH: ±{depthShift}PX</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-8xl font-black uppercase tracking-tight text-white leading-none">
                Red &amp; Cyan &amp;<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF4444] via-white to-[#00F0FF] drop-shadow-[4px_0px_0px_#EF4444]">Anaglyph Shift</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed font-sans pt-2">
                Left-eye visual channels encoded in pure red ink and right-eye channels in complementary cyan, tricking binocular vision into perceiving three-dimensional depth pop-outs.
              </p>
            </div>

            {/* Parallax Shift Slider */}
            <div className="p-4 bg-[#10182C] border border-slate-700 rounded-2xl text-center space-y-2">
              <span className="text-[10px] text-cyan-300 font-bold uppercase block">STEREOSCOPIC OFFSET</span>
              <div className="text-3xl font-black text-white">{depthShift} PX</div>
              <button
                onClick={() => setDepthShift((d) => (d >= 12 ? 3 : d + 3))}
                className="px-4 py-2 bg-gradient-to-r from-[#EF4444] to-[#00F0FF] text-black font-black text-xs uppercase rounded hover:bg-white transition-colors"
              >
                ADJUST 3D DEPTH
              </button>
            </div>
          </div>
        </header>

        {/* 3D Stereoscopy Channels */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-2" : "grid-cols-4"}`}>
          {[
            { eye: "LEFT EYE CHANNEL", color: "text-[#EF4444]", filter: "Pure Red Wratten 29", desc: "Absorbs red ink; sees dark cyan contours" },
            { eye: "RIGHT EYE CHANNEL", color: "text-[#00F0FF]", filter: "Pure Cyan Wratten 44A", desc: "Absorbs cyan ink; sees dark red contours" },
            { eye: "BINOCULAR FUSION", color: "text-white", filter: "Visual Cortex", desc: "Brain combines two offset angles into 3D volume" },
            { eye: "ZERO GHOSTING", color: "text-amber-400", filter: "Complementary Color", desc: "Complete spectral isolation between channels" },
          ].map((item, i) => (
            <div key={i} className="p-5 rounded-none bg-[#0E1528] border-2 border-slate-700 space-y-1">
              <div className={`text-xs font-black uppercase ${item.color}`}>{item.eye}</div>
              <div className="text-[11px] font-bold text-white">{item.filter}</div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Historic Anaglyph 3D Media */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              title: "1953 HOUSE OF WAX 3D",
              desc: "Dual interlocking 35mm film projectors equipped with Polaroid polarizing filters packing 1950s cinema theaters.",
            },
            {
              title: "EC COMICS THREE-DIMENSION",
              desc: "Hand-drawn acetate layer separations shifted on pin bars to create multi-plane horror comic pop-outs.",
            },
            {
              title: "NASA MARS ROVER NAVIGATION",
              desc: "Stereoscopic Navcam stereo camera pairs transmitting red/cyan anaglyphs for JPL scientists to plan rover driving paths.",
            },
          ].map((card, i) => (
            <div key={i} className="p-6 bg-[#0E1528] border border-slate-800 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase">{card.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-slate-800 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>PUT ON YOUR CARDBOARD 3D GLASSES NOW</span>
          <span>INTERPUPILLARY DISTANCE (IPD) CALIBRATION: 64MM</span>
        </footer>
      </div>
    </div>
  );
};
