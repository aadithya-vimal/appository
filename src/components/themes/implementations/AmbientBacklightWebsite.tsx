"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Sun, Sparkles, Sliders, Moon, Tv } from "lucide-react";

export const AmbientBacklightWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();
  const [scene, setScene] = useState<"sunset" | "ocean" | "aurora">("sunset");

  const scenes = {
    sunset: { name: "Sunset Horizon", color: "#F43F5E", grad: "from-[#F43F5E]/30 via-[#F59E0B]/20 to-transparent", text: "text-[#F43F5E]" },
    ocean: { name: "Deep Ocean Calm", color: "#3B82F6", grad: "from-[#3B82F6]/30 via-[#06B6D4]/20 to-transparent", text: "text-[#3B82F6]" },
    aurora: { name: "Nordic Aurora", color: "#10B981", grad: "from-[#10B981]/30 via-[#8B5CF6]/20 to-transparent", text: "text-[#10B981]" },
  };

  const current = scenes[scene];

  return (
    <div className="relative min-h-screen w-full bg-[#080B12] text-[#E2E8F0] font-sans selection:bg-[#F43F5E] selection:text-white overflow-x-hidden text-left p-4 sm:p-14">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-xl border border-white/20 text-white text-[10px] font-mono uppercase tracking-[0.2em] font-medium hover:bg-white hover:text-black transition-all shadow-md"
        >
          ← APPOSITORY // AMBILIGHT-BIAS
        </a>
      )}

      {/* Reactive diffused ambient backlight wall glow */}
      <div className={`fixed inset-0 bg-gradient-to-t ${current.grad} pointer-events-none transition-all duration-1000`} />

      <div className="relative z-10 max-w-4xl mx-auto space-y-16">
        <header className="border border-white/10 rounded-[36px] bg-slate-900/60 backdrop-blur-2xl p-8 sm:p-16 space-y-6 shadow-2xl">
          <div className="flex justify-between items-center text-xs font-mono uppercase tracking-[0.3em] font-bold border-b border-white/10 pb-3">
            <span className={current.text}>PHILIPS AMBILIGHT // DYNAMIC 4-SIDED LED PROJECTION</span>
            <span className="text-slate-400">BIAS LIGHTING // ZERO EYE STRAIN</span>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl sm:text-9xl font-light tracking-tight text-white leading-none">
                Diffused Wall &amp;<br /><span className={`${current.text} font-extralight italic`}>Ambient Bias</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed font-light pt-2">
                Projecting synchronized color washes onto surrounding wall surfaces to expand the perception of screen boundaries and enhance visual contrast in dimly lit spaces.
              </p>
            </div>

            {/* Scene Preset Buttons */}
            <div className="flex gap-2">
              {(["sunset", "ocean", "aurora"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setScene(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase transition-all ${
                    scene === s ? "bg-white text-black font-bold shadow-md" : "bg-white/10 text-slate-300 hover:bg-white/20"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Bias Lighting Ergonomics */}
        <div className={`grid gap-6 ${isMobileView ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            {
              benefit: "PUPIL DILATION STABILIZATION",
              desc: "Preventing the iris from rapidly expanding and contracting when dramatic bright scenes cut into pitch dark cinema frames.",
            },
            {
              benefit: "PERCEIVED BLACK LEVEL BOOST",
              desc: "Ambient wall illumination naturally increases perceived display contrast ratio, making shadow details appear deeper.",
            },
            {
              benefit: "SEAMLESS ROOM INTEGRATION",
              desc: "The architecture of the room becomes a physical extension of the entertainment experience with soft diffused perimeter glow.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-slate-900/40 border border-white/10 backdrop-blur-xl space-y-2 hover:border-white/30 transition-colors"
            >
              <h3 className="text-base font-semibold text-white">{item.benefit}</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </div>

        <footer className="border-t border-white/10 pt-6 flex flex-wrap justify-between text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
          <span>SOCIETY OF MOTION PICTURE &amp; TELEVISION ENGINEERS (SMPTE) RECOMMENDED</span>
          <span>WALL COLOR TEMPERATURE: 6,500K D65 BALANCED</span>
        </footer>
      </div>
    </div>
  );
};
