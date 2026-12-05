import React from "react";
import { Sparkles, Heart, ExternalLink, ShieldCheck } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

export const GlassFooter: React.FC = () => {
  const { isMobileView } = useViewport();
  return (
    <footer className="px-4 sm:px-6 max-w-7xl mx-auto pt-20 pb-12">
      <div className={`relative rounded-3xl ${isMobileView ? "p-5" : "p-8 sm:p-12"} bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]`}>
        <div className={`grid ${isMobileView ? "grid-cols-1 gap-6" : "grid-cols-1 md:grid-cols-12 gap-8"} pb-8 border-b border-white/10 text-left`}>
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="font-bold text-white tracking-tight text-base">AetherOS</span>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cyan-400/20 text-cyan-200 border border-cyan-400/30">
                Glassmorphism
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Canonical reference website for the Glassmorphism visual language inside Appository. Designed for modern spatial interfaces, neural consoles, and next-generation applications.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>All optical shaders operational</span>
            </div>
          </div>

          {/* Links Col 1 */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">Visual System</div>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><a href="#hero" className="hover:text-cyan-300 transition-colors">Optical Depth</a></li>
              <li><a href="#console" className="hover:text-cyan-300 transition-colors">Refraction Lab</a></li>
              <li><a href="#features" className="hover:text-cyan-300 transition-colors">Primitives</a></li>
              <li><a href="#metrics" className="hover:text-cyan-300 transition-colors">Telemetry</a></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">Architecture</div>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><a href="#pricing" className="hover:text-cyan-300 transition-colors">Pricing & Tiers</a></li>
              <li><span className="text-slate-500">Backdrop-Filter</span></li>
              <li><span className="text-slate-500">Specular Bevels</span></li>
              <li><span className="text-slate-500">Ambient Lighting</span></li>
            </ul>
          </div>

          {/* Links Col 3 */}
          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-white">Appository</div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Built as part of the open-source visual repository for AI coding agents.
            </p>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:text-cyan-200 font-medium transition-colors"
            >
              <span>Explore Themes</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Subfooter */}
        <div className={`pt-6 flex ${isMobileView ? "flex-col" : "flex-col sm:flex-row"} items-center justify-between gap-4 text-xs text-slate-500`}>
          <div>
            © {new Date().getFullYear()} Appository. Open-source theme reference architecture.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Accessibility</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">MIT License</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Cloudflare Edge</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
