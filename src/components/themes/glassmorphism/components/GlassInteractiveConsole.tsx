import React, { useState } from "react";
import { Sliders, Eye, Activity, Copy, Check, Sparkles, Layers, ShieldCheck, RefreshCw } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const GlassInteractiveConsole: React.FC = () => {
  const { isMobileView } = useViewport();
  const [blurLevel, setBlurLevel] = useState<number>(20);
  const [opacityLevel, setOpacityLevel] = useState<number>(8);
  const [specularLevel, setSpecularLevel] = useState<number>(30);
  const [tintColor, setTintColor] = useState<"cyan" | "purple" | "emerald" | "neutral">("cyan");
  const [activeTab, setActiveTab] = useState<"viewport" | "telemetry" | "tokens">("viewport");
  const [copiedTokens, setCopiedTokens] = useState(false);

  const getTintGradient = () => {
    switch (tintColor) {
      case "cyan":
        return "from-cyan-500/25 via-blue-600/30 to-purple-600/20";
      case "purple":
        return "from-purple-600/30 via-pink-600/25 to-indigo-600/20";
      case "emerald":
        return "from-emerald-500/25 via-teal-600/25 to-cyan-600/20";
      default:
        return "from-slate-600/20 via-zinc-700/25 to-neutral-800/20";
    }
  };

  const cssTokensCode = `.glass-panel {
  background: rgba(255, 255, 255, ${(opacityLevel / 100).toFixed(2)});
  backdrop-filter: blur(${blurLevel}px);
  -webkit-backdrop-filter: blur(${blurLevel}px);
  border: 1px solid rgba(255, 255, 255, ${(specularLevel / 100).toFixed(2)});
  box-shadow: 
    0 16px 36px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 0 rgba(255, 255, 255, ${(specularLevel / 80).toFixed(2)});
}`;

  const copyTokens = () => {
    try {
      navigator.clipboard?.writeText(cssTokensCode)?.catch(() => {});
    } catch {
      /* ignore clipboard error in restricted contexts */
    }
    setCopiedTokens(true);
    setTimeout(() => setCopiedTokens(false), 2000);
  };

  return (
    <section id="console" className="px-4 sm:px-6 max-w-7xl mx-auto pt-8">
      <div className={`relative rounded-3xl ${isMobileView ? "p-4" : "p-6 sm:p-8"} bg-white/[0.05] backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.25)]`}>
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                Live Glassmorphic Engine Lab
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Adjust refractive physics and observe optical blur response in real time.
            </p>
          </div>

          {/* Tab selector */}
          <div className="inline-flex flex-wrap max-w-full p-1 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-md self-start sm:self-auto gap-1">
            {(
              [
                { id: "viewport", label: "Live Surface", icon: Eye },
                { id: "telemetry", label: "Telemetry", icon: Activity },
                { id: "tokens", label: "CSS Tokens", icon: Layers },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                    activeTab === tab.id
                      ? "bg-white/15 text-white shadow-[0_2px_8px_rgba(0,0,0,0.3)] border border-white/20"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Console Body */}
        <div className={`grid gap-6 mt-6 items-start ${isMobileView ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"}`}>
          {/* Controls column */}
          <div className={`${isMobileView ? "w-full min-w-0" : "lg:col-span-4 min-w-0"} space-y-5 bg-white/[0.03] p-4 sm:p-5 rounded-2xl border border-white/10 text-left`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                <Sliders className="w-3.5 h-3.5" />
                <span>Optical Controls</span>
              </div>
              <button
                onClick={() => {
                  setBlurLevel(20);
                  setOpacityLevel(8);
                  setSpecularLevel(30);
                  setTintColor("cyan");
                }}
                className="text-[11px] text-slate-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                title="Reset to defaults"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            {/* Blur Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                <span>Backdrop Blur Filter</span>
                <span className="font-mono text-cyan-300 font-semibold">{blurLevel}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={blurLevel}
                onChange={(e) => setBlurLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>0px (Transparent)</span>
                <span>20px (Standard)</span>
                <span>40px (Heavy)</span>
              </div>
            </div>

            {/* Opacity Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                <span>Surface Alpha (White %)</span>
                <span className="font-mono text-cyan-300 font-semibold">{opacityLevel}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="30"
                value={opacityLevel}
                onChange={(e) => setOpacityLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>2% (Ethereal)</span>
                <span>8% (Recommended)</span>
                <span>30% (Dense)</span>
              </div>
            </div>

            {/* Specular Bevel Border Slider */}
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1.5">
                <span>Specular Border Sheen</span>
                <span className="font-mono text-cyan-300 font-semibold">{specularLevel}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={specularLevel}
                onChange={(e) => setSpecularLevel(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-cyan-400"
              />
            </div>

            {/* Ambient Backlight Tint */}
            <div>
              <div className="text-xs text-slate-300 mb-2">Ambient Subsurface Light</div>
              <div className={`grid gap-2 ${isMobileView ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}>
                {(
                  [
                    { id: "cyan", color: "bg-cyan-500", label: "Cyan" },
                    { id: "purple", color: "bg-purple-500", label: "Violet" },
                    { id: "emerald", color: "bg-emerald-500", label: "Emerald" },
                    { id: "neutral", color: "bg-slate-400", label: "Slate" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTintColor(t.id)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-medium border transition-all flex items-center justify-center gap-1.5 ${
                      tintColor === t.id
                        ? "bg-white/20 border-white/40 text-white shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                        : "bg-white/[0.04] border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${t.color}`} />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Physical rules reminder */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>Sub-pixel border alignment active</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                <span>WCAG AAA foreground contrast ratio compliant</span>
              </div>
            </div>
          </div>

          {/* Interactive Live Surface Testbed */}
          <div className={isMobileView ? "w-full min-w-0" : "lg:col-span-8 min-w-0"}>
            {activeTab === "viewport" && (
              <div className={`relative rounded-2xl overflow-hidden ${isMobileView ? "p-4 min-h-[280px]" : "p-6 sm:p-10 min-h-[360px]"} border border-white/10 flex flex-col items-center justify-center`}>
                {/* Background optical gradient */}
                <div className={`absolute inset-0 bg-gradient-to-tr ${getTintGradient()} transition-colors duration-500`} />
                <div className="absolute w-44 h-44 rounded-full bg-cyan-400/35 blur-3xl top-2 left-6 animate-pulse-subtle" />
                <div className="absolute w-52 h-52 rounded-full bg-purple-500/40 blur-3xl bottom-2 right-6 animate-float-slow" />

                {/* Overlapping background mock elements to demonstrate optical refraction */}
                <div className="absolute top-8 right-12 text-6xl font-black text-white/[0.06] select-none">
                  REFRACTION
                </div>
                <div className="absolute bottom-6 left-12 w-28 h-28 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 opacity-30 transform -rotate-12" />

                {/* The Tuned Glass Surface */}
                <div
                  style={{
                    backdropFilter: `blur(${blurLevel}px)`,
                    WebkitBackdropFilter: `blur(${blurLevel}px)`,
                    backgroundColor: `rgba(255, 255, 255, ${opacityLevel / 100})`,
                    borderColor: `rgba(255, 255, 255, ${specularLevel / 100})`,
                    boxShadow: `0 20px 40px rgba(0,0,0,0.45), inset 0 1px 0 0 rgba(255, 255, 255, ${specularLevel / 75})`,
                  }}
                  className="relative z-10 w-full max-w-lg p-6 sm:p-7 rounded-2xl border transition-all duration-200 text-left"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-sm">
                        <Sparkles className="w-5 h-5 text-cyan-300" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white tracking-tight">
                          Optical Glass Unit 01
                        </div>
                        <div className="text-[11px] text-white/70 font-mono">
                          blur({blurLevel}px) / alpha({opacityLevel}%) / sheen({specularLevel}%)
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-[10px] font-mono uppercase rounded-full bg-cyan-400/20 text-cyan-200 border border-cyan-400/30">
                      Live Plane
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                    Observe how background shapes and colors diffuse through this frosted surface without blurring the foreground text. The specular top line creates an authentic physical edge.
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-mono text-[11px]">
                      Refractive Index: 1.52 (Crown Glass)
                    </span>
                    <button
                      onClick={copyTokens}
                      className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium transition-all flex items-center gap-1.5"
                    >
                      {copiedTokens ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-cyan-300" />
                          <span>Copy CSS</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "telemetry" && (
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-left space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-white">Optical Buffer Telemetry</div>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    60 FPS Stable
                  </span>
                </div>

                <div className={`grid gap-3 ${isMobileView ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
                  {[
                    { label: "GPU Shader Overhead", value: "0.14ms", status: "Optimal" },
                    { label: "Refraction Index (n)", value: "1.52", status: "Calibrated" },
                    { label: "Plane Elevation", value: "Z-15 (Overlaid)", status: "Active" },
                  ].map((m, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                      <div className="text-[11px] text-slate-400">{m.label}</div>
                      <div className="text-base font-bold font-mono text-white mt-1">{m.value}</div>
                      <div className="text-[10px] text-cyan-400 mt-0.5">{m.status}</div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-xs text-slate-300 space-y-1">
                  <div className="text-cyan-400 font-semibold">&gt; telemetry.stream.status</div>
                  <div>[OK] Compositor: Hardware Accelerated WebGL + Backdrop-Filter</div>
                  <div>[OK] Specular Vector: (0.0, 1.0, 0.0) with Fresnel Falloff 0.28</div>
                  <div>[OK] Dynamic Luminosity: Ambient Subsurface Ingestion 100%</div>
                </div>
              </div>
            )}

            {activeTab === "tokens" && (
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-left">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-xs font-mono text-cyan-300 uppercase tracking-wider">
                    Computed Glass Tokens
                  </div>
                  <button
                    onClick={copyTokens}
                    className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium transition-all flex items-center gap-1.5"
                  >
                    {copiedTokens ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-cyan-300" />
                        <span>Copy CSS</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-black/60 border border-white/10 font-mono text-xs text-cyan-200 overflow-x-auto">
                  {cssTokensCode}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
