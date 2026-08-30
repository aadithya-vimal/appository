"use client";

import React, { useState } from "react";
import { CanonicalTheme } from "@/types/theme";
import { FileCode, Layers, Sparkles, Copy, Check, Clock, Compass, BookOpen, AlertCircle } from "lucide-react";
import { useViewport } from "../themes/glassmorphism/ViewportContext";

interface ThemeSpecInspectorProps {
  theme: CanonicalTheme;
  isStandalone?: boolean;
}

export const ThemeSpecInspector: React.FC<ThemeSpecInspectorProps> = ({
  theme,
  isStandalone = false,
}) => {
  const { isMobileView } = useViewport();
  const [copied, setCopied] = useState(false);

  const handleCopyPrompt = () => {
    if (theme.aiRecipe?.rawPrompt) {
      navigator.clipboard.writeText(theme.aiRecipe.rawPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0A0D14] text-[#E2E8F0] font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden text-left p-4 sm:p-8">
      {/* Floating Standalone Return Button */}
      {isStandalone && (
        <a
          href="/"
          className="fixed top-4 left-4 z-50 px-3.5 py-1.5 bg-[#161B26] border border-[#30363D] hover:border-blue-500 text-blue-400 text-xs font-semibold rounded-md shadow-lg transition-all"
        >
          ← Return to Appository
        </a>
      )}

      {/* Main Container */}
      <div className="max-w-4xl mx-auto space-y-6 pt-4">
        {/* Status Notice Banner */}
        <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>
              <strong>Specification Ready · Implementation Pending:</strong> This theme is catalogued in the Appository 716 master taxonomy. Its architectural DNA, visual tokens, and AI prompt recipe are ready for authoring.
            </span>
          </div>
          <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
            Spec Ready
          </span>
        </div>

        {/* Theme Header Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#121622] border border-[#262D3D] shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
              {theme.category}
            </span>
            <span className="text-xs font-mono text-gray-400">
              Archetype: {theme.archetype || "Application UI"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {theme.name}
          </h1>

          <p className="text-sm text-gray-300 leading-relaxed max-w-2xl">
            {theme.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {theme.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[#1A202E] border border-[#2E374A] rounded-md text-[11px] text-gray-300 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Design DNA Tokens & Modifiers Grid */}
        <div className={`grid gap-4 ${isMobileView ? "grid-cols-1" : "grid-cols-2"}`}>
          {/* Visual Modifiers */}
          <div className="p-5 rounded-xl bg-[#121622] border border-[#262D3D] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 border-b border-[#262D3D] pb-2">
              <Layers className="w-4 h-4" />
              <span>Level-2 Taxonomy Modifiers</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {theme.modifiers.map((mod) => (
                <div key={mod.category} className="p-2 rounded bg-[#161B28] border border-[#222A3A]">
                  <span className="text-[10px] text-gray-400 block">{mod.category}</span>
                  <span className="font-semibold text-white truncate block">{mod.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Color Tokens */}
          <div className="p-5 rounded-xl bg-[#121622] border border-[#262D3D] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 border-b border-[#262D3D] pb-2">
              <Sparkles className="w-4 h-4" />
              <span>Calibrated Color System</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 rounded bg-[#161B28]">
                <span className="text-gray-400">Background</span>
                <span className="font-mono text-white">{theme.aiRecipe?.colorSystem?.background || "#FFFFFF"}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[#161B28]">
                <span className="text-gray-400">Foreground</span>
                <span className="font-mono text-white">{theme.aiRecipe?.colorSystem?.foreground || "#111827"}</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-[#161B28]">
                <span className="text-gray-400">Accent</span>
                <span className="font-mono text-white">{theme.aiRecipe?.colorSystem?.accents || "#3B82F6"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recipe Prompt Ready to Copy */}
        <div className="p-6 rounded-xl bg-[#121622] border border-[#262D3D] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
              <FileCode className="w-4 h-4" />
              <span>Full AI Coding Recipe Prompt</span>
            </div>
            <button
              onClick={handleCopyPrompt}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-semibold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy AI Recipe"}</span>
            </button>
          </div>

          <pre className="p-4 rounded-lg bg-[#0A0D14] border border-[#222A3A] text-xs font-mono text-gray-300 overflow-x-auto whitespace-pre-wrap max-h-60 leading-relaxed">
            {theme.aiRecipe?.rawPrompt}
          </pre>
        </div>
      </div>
    </div>
  );
};
