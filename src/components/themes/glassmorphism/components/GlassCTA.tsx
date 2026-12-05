import React, { useState } from "react";
import { Sparkles, ArrowRight, ShieldCheck, Check } from "lucide-react";
import { useViewport } from "@/components/viewport/ViewportContext";

interface GlassCTAProps {
  onGetStarted: () => void;
}

export const GlassCTA: React.FC<GlassCTAProps> = ({ onGetStarted }) => {
  const { isMobileView } = useViewport();
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
    setTimeout(() => {
      onGetStarted();
    }, 800);
  };

  return (
    <section className="px-4 sm:px-6 max-w-7xl mx-auto pt-16">
      <div className={`relative rounded-3xl ${isMobileView ? "p-6" : "p-8 sm:p-14"} bg-gradient-to-tr from-cyan-600/20 via-blue-900/30 to-purple-900/25 backdrop-blur-3xl border border-white/20 shadow-[0_24px_64px_rgba(0,0,0,0.6),inset_0_1px_0_0_rgba(255,255,255,0.35)] text-center overflow-hidden`}>
        {/* Glow orbs inside CTA */}
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-cyan-400/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-purple-500/30 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-cyan-200 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Ready for Immediate Deployment</span>
          </div>

          <h2 className={`${isMobileView ? "text-2xl" : "text-3xl sm:text-5xl"} font-black text-white tracking-tight`}>
            Transcend opaque design today.
          </h2>

          <p className="mt-4 text-slate-200 text-xs sm:text-base leading-relaxed">
            Integrate canonical Glassmorphism into your application. Copy the full AI Recipe into your coding assistant or embed the React primitives directly.
          </p>

          <form onSubmit={handleSubmit} className={`mt-8 max-w-md mx-auto flex ${isMobileView ? "flex-col" : "flex-col sm:flex-row"} gap-2`}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="developer@aetheros.dev"
              className="flex-grow min-w-0 w-full px-4 py-3 rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/20 text-white placeholder-white/40 text-sm focus:outline-none focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20 transition-all"
              required
            />
            <button
              type="submit"
              className={`${isMobileView ? "w-full" : "w-full sm:w-auto"} px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2 transition-all active:scale-[0.98] flex-shrink-0`}
            >
              {isSubmitted ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Configured</span>
                </>
              ) : (
                <>
                  <span>Get Access</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-300 font-mono">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              MIT Licensed Blueprint
            </span>
            <span>•</span>
            <span>Cloudflare Edge Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
};
