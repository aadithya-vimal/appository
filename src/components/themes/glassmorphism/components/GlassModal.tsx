"use client";

import React, { useEffect, useState } from "react";
import { X, Sparkles, Check, ArrowRight, ShieldCheck, Terminal } from "lucide-react";

interface GlassModalProps {
  type: string;
  onClose: () => void;
}

export const GlassModal: React.FC<GlassModalProps> = ({ type, onClose }) => {
  const [apiKey, setApiKey] = useState("");
  const [status, setStatus] = useState<"idle" | "connecting" | "connected">("idle");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("connecting");
    setTimeout(() => {
      setStatus("connected");
      setTimeout(() => {
        onClose();
      }, 1200);
    }, 800);
  };

  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Heavy frosted backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xl transition-opacity animate-in fade-in duration-200"
      />

      {/* Elevated Glass Dialog */}
      <div className="relative z-10 w-full max-w-lg rounded-3xl p-6 sm:p-8 bg-[#0e1424]/90 backdrop-blur-2xl border border-white/20 shadow-[0_24px_70px_rgba(0,0,0,0.7),inset_0_1px_0_0_rgba(255,255,255,0.35)] animate-in zoom-in-95 duration-200 text-left">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                {type === "pricing" ? "Deploy Optical Cluster" : "Connect Neural Workspace"}
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">AetherOS Refraction Gateway</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal content */}
        <div className="py-5 space-y-4">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Configure your client session key to bind this Glassmorphism interface to your real-time agent pipeline.
          </p>

          <form onSubmit={handleConnect} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Workspace Session Identifier
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="aether_live_session_948f..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-white placeholder-white/30 text-xs font-mono focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/10 text-[11px] font-mono text-cyan-300 flex items-start gap-2">
              <Terminal className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
              <span>Backdrop-filter layer verified: GPU hardware acceleration active.</span>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-slate-300 text-xs font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={status === "connecting" || status === "connected"}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-1.5 transition-all"
              >
                {status === "connecting" && <span>Syncing...</span>}
                {status === "connected" && (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Connected</span>
                  </>
                )}
                {status === "idle" && (
                  <>
                    <span>Initialize Session</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Footer info */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            Zero-Telemetry Leak Guarantee
          </span>
          <span>Press ESC to dismiss</span>
        </div>
      </div>
    </div>
  );
};
