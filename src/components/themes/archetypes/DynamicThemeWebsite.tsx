"use client";

import React, { useState } from "react";
import { CanonicalTheme } from "@/types/theme";
import { Sparkles, ArrowRight, Layers, Sliders, Check, Copy, ExternalLink, ShieldCheck } from "lucide-react";
import { useViewport } from "../glassmorphism/ViewportContext";

interface DynamicThemeWebsiteProps {
  theme: CanonicalTheme;
  isStandalone?: boolean;
}

export const DynamicThemeWebsite: React.FC<DynamicThemeWebsiteProps> = ({
  theme,
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [activeTab, setActiveTab] = useState<"spec" | "tokens" | "context">("spec");
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyToken = (val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedToken(val);
    setTimeout(() => setCopiedToken(null), 1800);
  };

  return (
    <div className="relative min-h-screen w-full bg-white dark:bg-[#0D1117] text-gray-900 dark:text-[#F0F6FC] font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden text-left transition-colors duration-200">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-white dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] hover:border-blue-500 text-gray-800 dark:text-[#F0F6FC] text-xs font-semibold rounded-md shadow-md transition-all flex items-center gap-1.5"
        >
          <span>← Appository</span>
        </a>
      )}

      {/* Theme Header Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0D1117]/95 backdrop-blur-md border-b border-gray-200 dark:border-[#30363D] px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            {theme.name.charAt(0)}
          </div>
          <div>
            <h2 className="font-bold text-sm sm:text-base tracking-tight text-gray-900 dark:text-white">
              {theme.name}
            </h2>
            <span className="text-[11px] text-gray-500 dark:text-[#8B949E] block">
              {theme.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-block text-xs font-medium px-2.5 py-1 bg-gray-100 dark:bg-[#21262D] text-gray-700 dark:text-[#8B949E] rounded-md">
            {theme.archetype}
          </span>
          <a
            href="#tokens"
            className="px-3.5 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-semibold rounded-md transition-colors"
          >
            Design Tokens
          </a>
        </div>
      </header>

      {/* Main Content Stream */}
      <main className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-16">
        {/* Hero Banner */}
        <section className="space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/60 rounded-md text-xs font-semibold text-blue-600 dark:text-blue-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Canonical Design System</span>
          </div>

          <h1 className={`${isMobileView ? "text-3xl" : "text-4xl sm:text-5xl lg:text-6xl"} font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight`}>
            {theme.name}
          </h1>

          <p className="text-base sm:text-lg text-gray-600 dark:text-[#8B949E] max-w-2xl leading-relaxed">
            {theme.philosophy}
          </p>

          <div className="pt-2 flex flex-wrap gap-2">
            {theme.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 dark:bg-[#21262D] text-gray-700 dark:text-[#C9D1D9]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </section>

        {/* Level 2 Taxonomy Modifiers */}
        <section className="p-6 rounded-xl bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-4">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-[#30363D] pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-500" />
              <span>Active Modifiers (Level 2 Taxonomy)</span>
            </span>
            <span className="text-xs text-gray-500 dark:text-[#8B949E]">
              {theme.modifiers.length} Configured
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
            {theme.modifiers.map((mod) => (
              <div
                key={mod.category}
                className="p-3 bg-white dark:bg-[#0D1117] rounded-lg border border-gray-200/80 dark:border-[#30363D] text-left"
              >
                <span className="text-[10px] font-semibold text-gray-400 dark:text-[#8B949E] uppercase block">
                  {mod.category}
                </span>
                <span className="text-xs font-bold text-gray-900 dark:text-[#F0F6FC] mt-0.5 block truncate">
                  {mod.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Tokens Testbed */}
        <section id="tokens" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
              Design Token Matrix
            </h3>
            <span className="text-xs text-gray-500">Click token value to copy</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { label: "Background", val: theme.aiRecipe?.colorSystem.background || "#FFFFFF" },
              { label: "Foreground", val: theme.aiRecipe?.colorSystem.foreground || "#111827" },
              { label: "Surfaces", val: theme.aiRecipe?.colorSystem.surfaces || "#F6F8FA" },
              { label: "Accents", val: theme.aiRecipe?.colorSystem.accents || "#3B82F6" },
              { label: "Borders", val: theme.aiRecipe?.colorSystem.borders || "#E5E7EB" },
              { label: "Typography", val: theme.aiRecipe?.typography.display || "Outfit, sans-serif" },
            ].map((token, idx) => (
              <div
                key={idx}
                onClick={() => copyToken(token.val)}
                className="p-3.5 bg-gray-50 dark:bg-[#161B22] rounded-lg border border-gray-200 dark:border-[#30363D] hover:border-blue-500 cursor-pointer transition-colors group flex items-center justify-between"
              >
                <div className="min-w-0 pr-2">
                  <span className="text-[11px] font-medium text-gray-500 dark:text-[#8B949E] block">
                    {token.label}
                  </span>
                  <span className="text-xs font-mono font-semibold text-gray-900 dark:text-[#F0F6FC] truncate block mt-0.5">
                    {token.val}
                  </span>
                </div>
                {copiedToken === token.val ? (
                  <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-500 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Recommended Context Section */}
        <section className="p-6 rounded-xl bg-gray-50 dark:bg-[#161B22] border border-gray-200 dark:border-[#30363D] space-y-3">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
            Optimal Archetype & Context
          </h3>
          <p className="text-xs text-gray-600 dark:text-[#8B949E] leading-relaxed">
            {theme.name} is ideally suited for products requiring high clarity in {theme.archetype}.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {theme.context.recommendedUseCases.map((u, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-md text-xs font-medium bg-white dark:bg-[#0D1117] border border-gray-200 dark:border-[#30363D] text-gray-700 dark:text-[#C9D1D9]"
              >
                {u}
              </span>
            ))}
          </div>
        </section>
      </main>

      {/* Universal Footer */}
      <footer className="border-t border-gray-200 dark:border-[#30363D] py-8 text-center text-xs text-gray-500 dark:text-[#8B949E]">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <span>{theme.name} • Appository Theme Catalogue</span>
          <a href="/" className="hover:text-blue-500 font-semibold transition-colors">
            Return to Discovery Warehouse ↗
          </a>
        </div>
      </footer>
    </div>
  );
};
