"use client";

import React, { useState } from "react";
import { useViewport } from "@/components/viewport/ViewportContext";
import { Package, Download, Terminal, CheckCircle2 } from "lucide-react";

export const DeveloperToolingWebsite: React.FC<{ isStandalone?: boolean }> = ({ isStandalone = false }) => {
  const { isMobileView } = useViewport();

  const packages = [
    { name: "appository-cli", ver: "v2.8.0", dl: "142k / wk", desc: "Command-line toolchain for synthesizing and bundling theme design specifications." },
    { name: "appository-core", ver: "v2.8.0", dl: "420k / wk", desc: "Core Rust/WASM primitives runtime for zero-runtime CSS token extraction." },
    { name: "appository-react", ver: "v2.8.0", dl: "280k / wk", desc: "Type-safe React 19 bindings and ViewportContext providers." },
  ];

  return (
    <div className="relative min-h-screen w-full bg-[#0D0F14] text-[#E5E9F0] font-mono selection:bg-[#FF5722] selection:text-white overflow-x-hidden text-left p-4 sm:p-10">
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 rounded bg-[#FF5722] text-white text-[10px] uppercase tracking-[0.2em] font-black hover:bg-orange-600 transition-all shadow-md"
        >
          ← APPOSITORY // DEV-TOOLING
        </a>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <header className="border border-orange-950/40 rounded-2xl bg-[#141820] p-6 sm:p-8 space-y-4 shadow-xl">
          <div className="flex justify-between items-center text-xs text-[#FF5722] uppercase tracking-widest font-bold border-b border-slate-800 pb-3">
            <span>TOOLCHAIN ECOSYSTEM // REGISTRY V3</span>
            <span>NODE: REGISTRY.APPOSITORY.DEV</span>
          </div>

          <h1 className="text-3xl sm:text-6xl font-black uppercase tracking-tight text-white">
            Developer Tooling
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Fast, deterministic package resolution, multi-target cross-compilation toolchains, and offline-first dependency vendoring.
          </p>

          {/* Quick install box */}
          <div className="p-3 bg-black/60 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
            <span className="text-slate-300">
              <span className="text-[#FF5722] font-bold">$</span> curl -fsSL https://get.appository.dev | sh
            </span>
            <span className="text-[10px] text-slate-500 font-bold">SHA256 SIGNED</span>
          </div>
        </header>

        {/* Packages List */}
        <div className="space-y-4">
          <div className="text-xs font-bold uppercase text-slate-400">Core Registry Crates</div>
          <div className="grid gap-4">
            {packages.map((pkg, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-[#141820] border border-slate-800 space-y-2 hover:border-[#FF5722]/50 transition-colors"
              >
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-[#FF5722]" />
                    <span className="text-base font-black text-white">{pkg.name}</span>
                    <span className="text-xs text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                      {pkg.ver}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">{pkg.dl}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">{pkg.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="border-t border-slate-800 pt-4 flex flex-wrap justify-between text-xs text-slate-500 uppercase tracking-widest font-bold">
          <span>COMPILER TARGETS: x86_64, aarch64, wasm32-unknown</span>
          <span>LICENSE: MIT / APACHE-2.0</span>
        </footer>
      </div>
    </div>
  );
};
